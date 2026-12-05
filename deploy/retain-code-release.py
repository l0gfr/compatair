#!/usr/bin/env python3
"""Keep the deployed CompatAir code from the three latest successful releases."""

import fcntl
import os
import pwd
import re
import stat
import sys
import tarfile
from contextlib import contextmanager
from pathlib import Path


DEPLOY_ROOT = Path('/var/www/html/compatair')
STORE_NAME = 'compatair-code-versions'
COMMIT = re.compile(r'[0-9a-f]{40}')
VERSION = re.compile(r'code-([0-9]{12})-([0-9a-f]{40})\.tar\.gz')
NAME = re.compile(r'[A-Za-z0-9_][A-Za-z0-9_.-]*')
WIDGET = re.compile(r'v[0-9]+(?:\.[0-9]+){0,2}')
PROTECTED = re.compile(r'(?:^|[_.-])(?:sqlite[0-9]*|db|borg|watch|l0gwatch|modsec|modsecurity|waf|secrets?|credentials?)(?:$|[_.-])', re.I)
DIR_FLAGS = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
READ_FLAGS = os.O_RDONLY | os.O_NONBLOCK | os.O_NOFOLLOW
SCRATCH = '.pending-code.tar.gz'
CODE_LIMIT = 32 * 1024 * 1024
ENTRY_LIMIT = 1024


@contextmanager
def directory(path, parent=None):
    descriptor = os.open(path, DIR_FLAGS, dir_fd=parent)
    try:
        yield descriptor
    finally:
        os.close(descriptor)


def checked_private_file(name, store):
    info = os.stat(name, dir_fd=store, follow_symlinks=False)
    if (not stat.S_ISREG(info.st_mode) or info.st_uid != os.geteuid()
            or stat.S_IMODE(info.st_mode) != 0o600 or info.st_nlink != 1 or info.st_dev != os.fstat(store).st_dev):
        raise ValueError(f'Unexpected file in private code store: {name}')
    return info


def require_active(root, commit):
    release = root / 'releases' / commit
    if (root / 'current').resolve(strict=True) != release:
        raise ValueError('The verified release is no longer active')
    with os.fdopen(os.open(root / 'DEPLOYED_SHA', READ_FLAGS), 'rb') as marker:
        if not stat.S_ISREG(os.fstat(marker.fileno()).st_mode) or marker.read(42) != (commit + '\n').encode('ascii'):
            raise ValueError('The active release marker disagrees with public verification')


def code_files(release):
    def files(parent, prefix, suffixes):
        for name in sorted(os.listdir(parent)):
            if name.endswith(suffixes) and NAME.fullmatch(name) and not PROTECTED.search(name):
                yield parent, name, f'{prefix}/{name}'

    with directory('_server', release) as server:
        yield from files(server, '_server', ('.mjs',))
    with directory('_ops', release) as ops:
        yield from files(ops, '_ops', ('.mjs',))
        with directory('lib', ops) as lib:
            yield from files(lib, '_ops/lib', ('.mjs',))
    with directory('_assets', release) as assets:
        yield from files(assets, '_assets', ('.js', '.css'))
    with directory('widget', release) as widgets:
        for version in sorted(os.listdir(widgets)):
            if WIDGET.fullmatch(version):
                with directory(version, widgets) as client:
                    yield from files(client, f'widget/{version}', ('.js', '.css'))


def capture(output, release):
    seen = set()
    total = 0
    source_device = os.fstat(release).st_dev
    with tarfile.open(fileobj=output, mode='w:gz', compresslevel=3) as archive:
        for parent, name, relative in code_files(release):
            with os.fdopen(os.open(name, READ_FLAGS, dir_fd=parent), 'rb') as source:
                info = os.fstat(source.fileno())
                if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1 or info.st_dev != source_device:
                    raise ValueError(f'Unexpected code file: {relative}')
                total += info.st_size
                if total > CODE_LIMIT or len(seen) >= ENTRY_LIMIT:
                    raise ValueError('Code snapshot exceeds its size or entry limit')
                if source.read(16) == b'SQLite format 3\0':
                    raise ValueError(f'Database signature in code path: {relative}')
                source.seek(0)
                entry = tarfile.TarInfo(relative)
                entry.size = info.st_size
                entry.mode = 0o644
                archive.addfile(entry, source)
                after = os.fstat(source.fileno())
                if (after.st_size, after.st_mtime_ns, after.st_ctime_ns) != (info.st_size, info.st_mtime_ns, info.st_ctime_ns):
                    raise ValueError(f'Code changed during snapshot: {relative}')
            seen.add(relative)
    if not {'_server/mcp-core.mjs', '_server/mcp-server.mjs'}.issubset(seen):
        raise ValueError('The verified release is missing required MCP code')


def publish(root, home, commit):
    require_active(root, commit)
    with directory(home) as private_home:
        try:
            os.mkdir(STORE_NAME, mode=0o700, dir_fd=private_home)
            os.fsync(private_home)
        except FileExistsError:
            pass
        with directory(STORE_NAME, private_home) as store:
            info = os.fstat(store)
            if info.st_uid != os.geteuid() or stat.S_IMODE(info.st_mode) != 0o700 or info.st_dev != os.fstat(private_home).st_dev:
                raise ValueError('The code store must be private and owned by the deployment user')
            with os.fdopen(os.open('.lock', os.O_RDWR | os.O_CREAT | os.O_NOFOLLOW | os.O_NONBLOCK, 0o600, dir_fd=store)) as lock:
                fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
                if checked_private_file('.lock', store).st_ino != os.fstat(lock.fileno()).st_ino:
                    raise ValueError('Code retention lock changed')
                return publish_locked(root, commit, store)


def publish_locked(root, commit, store):
    versions = {}
    for name in os.listdir(store):
        match = VERSION.fullmatch(name)
        if match:
            checked_private_file(name, store)
            versions[name] = match[2]
    serial = int(max(versions)[5:17]) + 1 if versions else 1
    if serial >= 10**12:
        raise ValueError('Code version sequence exhausted')
    newest = f'code-{serial:012d}-{commit}.tar.gz'
    try:
        checked_private_file(SCRATCH, store)
    except FileNotFoundError:
        pass
    else:
        os.unlink(SCRATCH, dir_fd=store)
    scratch = os.open(SCRATCH, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=store)
    try:
        with os.fdopen(scratch, 'wb') as output:
            with directory(root / 'releases') as releases, directory(commit, releases) as release:
                capture(output, release)
            output.flush()
            os.fsync(output.fileno())
        require_active(root, commit)
        os.replace(SCRATCH, newest, src_dir_fd=store, dst_dir_fd=store)
        os.fsync(store)
    finally:
        try:
            os.unlink(SCRATCH, dir_fd=store)
        except FileNotFoundError:
            pass
    retained = {commit}
    for name, previous in sorted(versions.items(), reverse=True):
        if len(retained) < 3 and previous not in retained:
            retained.add(previous)
        else:
            checked_private_file(name, store)
            os.unlink(name, dir_fd=store)
    os.fsync(store)
    return len(retained)


def main(argv):
    user = pwd.getpwuid(os.geteuid())
    if len(argv) != 1 or not COMMIT.fullmatch(argv[0]) or user.pw_name != 'compatair-deploy':
        print('Usage: retain-code-release.py <production-commit> as compatair-deploy', file=sys.stderr)
        return 2
    try:
        os.umask(0o077)
        count = publish(DEPLOY_ROOT, Path(user.pw_dir), argv[0])
    except (OSError, ValueError, tarfile.TarError) as error:
        print(f'CompatAir code retention: {error}', file=sys.stderr)
        return 1
    print(f'CompatAir code retained for {argv[0]} ({count}/3 versions)')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
