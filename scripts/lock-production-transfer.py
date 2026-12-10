"""Receive the production handoff under the same lock as deploy and rollback."""

import fcntl
import os
import re
import stat
import sys


PRODUCTION = "/var/www/html/compatair"
RECEIVER_PATH = r"/home/[a-z_][a-z0-9_-]*/compatair-deploy"
LOCK_NAME = ".release-retention.lock"
LOCK_FD = 3
NO_FOLLOW = os.O_NOFOLLOW | os.O_NONBLOCK

RECEIVE = r"""
set -Eeuo pipefail
umask 022
deploy_root=$1 remote_dir=$2 revision=$3
release="compatair-$revision.tar.xz"
admin="compatair-admin-$revision.tar.gz"
files=("$release" "$release.sha256" "$admin" "$admin.sha256" deploy-remote.sh rollback-remote.sh)

staging=$(mktemp -d "$remote_dir/.incoming-transfer.XXXXXXXX")
cleanup() { rm -rf -- "$staging"; }
trap cleanup EXIT
trap 'exit 129' HUP
trap 'exit 130' INT
trap 'exit 143' TERM
cd -- "$staging"
tar -xf - --no-same-owner --no-same-permissions -- "${files[@]}"
for file in "${files[@]}"; do
    [[ -f $file && ! -L $file ]]
    destination=$remote_dir/$file
    [[ ! -L $destination && ( ! -e $destination || -f $destination ) ]]
done
check_package() {
    local file=$1 line expected actual
    # Accept only the one record emitted by the packaging job, never paths from the transfer.
    [[ $(wc -c < "$file.sha256") -eq $((67 + ${#file})) ]]
    IFS= read -r line < "$file.sha256"
    expected=${line:0:64}
    [[ $expected =~ ^[0-9a-f]{64}$ && $line == "$expected  $file" ]]
    actual=$(sha256sum -- "$file")
    [[ ${actual%% *} == "$expected" ]]
}
check_package "$admin"
check_package "$release"
tar -tzf "$admin" > /dev/null

for file in "${files[@]}"; do
    mv -f -- "$file" "$remote_dir/$file"
done
cd -- "$remote_dir"
tar -xzf "$admin"
cleanup
trap - EXIT HUP INT TERM
exec /bin/bash "$remote_dir/deploy-remote.sh" "$remote_dir/$release" "$remote_dir/$release.sha256" "$deploy_root" "$revision"
"""


def owned_directory(path, uid):
    if not os.path.isabs(path) or os.path.realpath(path) != path:
        raise ValueError("Production transfer directory must be canonical")
    descriptor = os.open(path, os.O_RDONLY | os.O_DIRECTORY | NO_FOLLOW)
    info = os.fstat(descriptor)
    if info.st_uid != uid or info.st_mode & 0o022:
        os.close(descriptor)
        raise ValueError("Unsafe production transfer directory owner or permissions")
    return descriptor


def acquire_lock(root, uid):
    directory = owned_directory(root, uid)
    try:
        root_info = os.fstat(directory)
        descriptor = os.open(LOCK_NAME, os.O_RDWR | os.O_CREAT | NO_FOLLOW, 0o600, dir_fd=directory)
        try:
            info = os.fstat(descriptor)
            if (not stat.S_ISREG(info.st_mode) or info.st_uid != uid or info.st_nlink != 1
                    or stat.S_IMODE(info.st_mode) != 0o600 or info.st_dev != root_info.st_dev):
                raise ValueError("Unsafe production release lock")
            fcntl.flock(descriptor, fcntl.LOCK_EX | fcntl.LOCK_NB)
            current = os.stat(LOCK_NAME, dir_fd=directory, follow_symlinks=False)
            if (current.st_dev, current.st_ino) != (info.st_dev, info.st_ino):
                raise ValueError("Production release lock was replaced")
            live_root = os.lstat(root)
            if (live_root.st_dev, live_root.st_ino) != (root_info.st_dev, root_info.st_ino):
                raise ValueError("Production deployment root was replaced")
            return descriptor
        except BaseException:
            os.close(descriptor)
            raise
    finally:
        os.close(directory)


def prepare_receiver(path, uid):
    parent, name = os.path.split(path)
    home = owned_directory(parent, uid)
    try:
        try:
            os.mkdir(name, mode=0o700, dir_fd=home)
        except FileExistsError:
            pass
        descriptor = os.open(name, os.O_RDONLY | os.O_DIRECTORY | NO_FOLLOW, dir_fd=home)
        try:
            info = os.fstat(descriptor)
            if info.st_uid != uid or stat.S_IMODE(info.st_mode) != 0o700:
                raise ValueError("Production receiver is not private")
        finally:
            os.close(descriptor)
    finally:
        os.close(home)


def main(argv):
    uid = os.geteuid()
    if (uid == 0 or uid != os.getuid() or len(argv) != 3 or argv[0] != PRODUCTION
            or not re.fullmatch(RECEIVER_PATH, argv[1])
            or not re.fullmatch(r"[0-9a-f]{40}", argv[2])):
        raise ValueError("Invalid production transfer arguments or account")
    descriptor = acquire_lock(argv[0], uid)
    try:
        prepare_receiver(argv[1], uid)
        if descriptor != LOCK_FD:
            os.dup2(descriptor, LOCK_FD, inheritable=True)
        else:
            os.set_inheritable(LOCK_FD, True)
        environment = dict(os.environ, COMPATAIR_RELEASE_LOCK_FD=str(LOCK_FD))
        os.execve("/bin/bash", ["/bin/bash", "-c", RECEIVE, "compatair-transfer", *argv], environment)
    finally:
        os.close(descriptor)


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except BlockingIOError:
        sys.exit("Production release lock is busy; transfer refused")
    except (OSError, ValueError) as error:
        sys.exit(f"Production transfer refused: {error}")
