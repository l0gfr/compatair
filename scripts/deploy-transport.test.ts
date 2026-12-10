import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, readdirSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { parseDocument } from 'yaml';

const workflow = parseDocument(readFileSync(new URL('../.github/workflows/deploy-production.yml', import.meta.url), 'utf8')).toJS();
const transfer = workflow.jobs.deploy.steps.find((step: { name: string }) => step.name === 'Transfer and activate release').run;
const receiver = readFileSync(new URL('./lock-production-transfer.py', import.meta.url), 'utf8');
const roots: string[] = [];
const sha = 'a'.repeat(40);

afterEach(() => { for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true }); });

function fixture() {
	const root = realpathSync(mkdtempSync(join(tmpdir(), 'compatair-transfer-')));
	roots.push(root);
	mkdirSync(join(root, 'bin'));
	mkdirSync(join(root, 'scripts'));
	mkdirSync(join(root, 'production'), { mode: 0o755 });
	chmodSync(join(root, 'production'), 0o2755);
	const lock = join(root, 'production/.release-retention.lock');
	writeFileSync(join(root, 'scripts/lock-production-transfer.py'), receiver
		.replace(/^PRODUCTION = .*$/m, `PRODUCTION = ${JSON.stringify(join(root, 'production'))}`)
		.replace(/^RECEIVER_PATH = .*$/m, `RECEIVER_PATH = re.escape(${JSON.stringify(join(root, 'received'))})`));
	const executable = (name: string, code: string) => writeFileSync(join(root, 'bin', name), code, { mode: 0o755 });
	executable('nc', '#!/bin/sh\nprintf "knock\\n" >> "$TEST_ROOT/attempts"\nexit 1\n');
	executable('sleep', '#!/bin/sh\nexit 0\n');
	// No network: run the captured receiver command in this disposable directory.
	executable('ssh', `#!${process.execPath}
const fs = require('node:fs');
const { spawnSync } = require('node:child_process');
fs.appendFileSync(process.env.TEST_ROOT + '/attempts', 'ssh\\n');
fs.writeFileSync(process.env.TEST_ROOT + '/ssh-args.json', JSON.stringify(process.argv.slice(2)));
if (process.env.TEST_TRANSPORT_FAILURE === '1') process.exit(255);
const command = process.argv.at(-1)
  .replaceAll('/home/deploy-test/compatair-deploy', process.env.TEST_ROOT + '/received')
  .replaceAll('/var/www/html/compatair', process.env.TEST_ROOT + '/production');
// Real SSH consumes the complete transport stream. Drain the synthetic
// archive too: BSD tar can still be writing padding after extraction exits.
let payload = fs.readFileSync(0);
if (process.env.TEST_TRUNCATED_TRANSFER === '1') payload = payload.subarray(0, 1300);
const options = { input: payload, stdio: ['pipe', 'inherit', 'inherit'], env: process.env };
const result = process.env.TEST_HOLD_LOCK === '1'
  ? spawnSync('/usr/bin/python3', ['-c', 'import fcntl, sys, subprocess; lock = open(sys.argv[1], "rb"); fcntl.flock(lock, fcntl.LOCK_EX); sys.exit(subprocess.run(["/bin/bash", "-c", sys.argv[2]]).returncode)', process.env.TEST_ROOT + '/production/.release-retention.lock', command], options)
  : spawnSync('/bin/bash', ['-c', command], options);
process.exit(result.status ?? 1);
`);
	executable('sha256sum', `#!${process.execPath}
const fs = require('node:fs');
const { createHash } = require('node:crypto');
if (process.argv[2] === '--') {
  const file = process.argv[3];
  process.stdout.write(createHash('sha256').update(fs.readFileSync(file)).digest('hex') + '  ' + file + '\\n');
  process.exit(0);
}
const [digest, file] = fs.readFileSync(process.argv[3], 'utf8').trim().split(/\\s+/);
process.exit(createHash('sha256').update(fs.readFileSync(file)).digest('hex') === digest ? 0 : 1);
`);
	writeFileSync(join(root, 'scripts/deploy-remote.sh'), `#!/bin/bash
set -e
[[ \${COMPATAIR_RELEASE_LOCK_FD:-} == 3 ]]
/usr/bin/python3 - "$TEST_ROOT/production/.release-retention.lock" <<'PYTHON'
import fcntl, os, sys
current, inherited = os.stat(sys.argv[1]), os.fstat(3)
assert (current.st_dev, current.st_ino) == (inherited.st_dev, inherited.st_ino)
fcntl.flock(3, fcntl.LOCK_EX | fcntl.LOCK_NB)
with open(sys.argv[1], 'rb') as independent:
    try:
        fcntl.flock(independent, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        pass
    else:
        raise AssertionError('The release lock is not held across activation')
PYTHON
sha256sum --check "$2"
printf "%s\\n" "$@" > "$TEST_ROOT/activated"
exit "\${TEST_ACTIVATION_STATUS:-0}"
`);
	writeFileSync(join(root, 'scripts/rollback-remote.sh'), '#!/bin/bash\n# rollback fixture\n');
	writeFileSync(join(root, `compatair-${sha}.tar.xz`), 'release fixture');
	writeFileSync(join(root, 'approved-config.txt'), 'admin fixture');
	const archive = spawnSync('tar', ['-czf', `compatair-admin-${sha}.tar.gz`, 'approved-config.txt'], { cwd: root });
	expect(archive.status).toBe(0);
	for (const name of [`compatair-${sha}.tar.xz`, `compatair-admin-${sha}.tar.gz`]) {
		writeFileSync(join(root, `${name}.sha256`), `${createHash('sha256').update(readFileSync(join(root, name))).digest('hex')}  ${name}\n`);
	}
	const run = (extra: Record<string, string> = {}) => spawnSync('/bin/bash', ['-c', transfer], {
		cwd: root, encoding: 'utf8', timeout: 10_000,
		env: { ...process.env, PATH: `${join(root, 'bin')}:${process.env.PATH}`, TEST_ROOT: root,
			DEPLOY_HOST: 'deploy.invalid', DEPLOY_PORT: '2222', DEPLOY_USER: 'deploy-test',
			COMPATAIR_VALIDATION_STARTED_AT: String(Math.floor(Date.now() / 1000)),
			DEPLOY_KNOCK_PORTS: '10001 10002 10003', DEPLOY_PATH: '/var/www/html/compatair', GITHUB_SHA: sha, ...extra },
	});
	const attempts = () => existsSync(join(root, 'attempts')) ? readFileSync(join(root, 'attempts'), 'utf8').trim().split('\n') : [];
	return { root, lock, run, attempts };
}

describe('single-session production transfer', () => {
	it('transfers both archives and activates only the requested release over one connection', () => {
		const { root, lock, run, attempts } = fixture();
		expect(existsSync(lock)).toBe(false);
		const result = run();
		expect(result.status, result.stderr).toBe(0);
		expect(attempts()).toEqual(['knock', 'knock', 'knock', 'ssh']);
		expect(readFileSync(join(root, 'received/approved-config.txt'), 'utf8')).toBe('admin fixture');
		expect(readFileSync(join(root, 'received/rollback-remote.sh'), 'utf8')).toBe(readFileSync(join(root, 'scripts/rollback-remote.sh'), 'utf8'));
		expect(statSync(lock).mode & 0o777).toBe(0o600);
		expect(readdirSync(join(root, 'received')).some(name => name.startsWith('.incoming-transfer.'))).toBe(false);
		expect(statSync(join(root, 'activated')).mode & 0o444).toBe(0o444);
		expect(readFileSync(join(root, 'activated'), 'utf8').trim().split('\n')).toEqual([
			`${root}/received/compatair-${sha}.tar.xz`, `${root}/received/compatair-${sha}.tar.xz.sha256`, `${root}/production`, sha,
		]);
		const args: string[] = JSON.parse(readFileSync(join(root, 'ssh-args.json'), 'utf8'));
		for (const option of ['StrictHostKeyChecking=yes', 'BatchMode=yes', 'ConnectionAttempts=1', 'ControlPath=none']) expect(args).toContain(option);
	});

	it('stops after the first transport failure without reconnecting or activating', () => {
		const { root, run, attempts } = fixture();
		expect(run({ TEST_TRANSPORT_FAILURE: '1' }).status).not.toBe(0);
		expect(attempts()).toEqual(['knock', 'knock', 'knock', 'ssh']);
		expect(existsSync(join(root, 'activated'))).toBe(false);
	});

	it('propagates activation failure without opening another connection', () => {
		const { run, attempts } = fixture();
		expect(run({ TEST_ACTIVATION_STATUS: '42' }).status).toBe(42);
		expect(attempts()).toEqual(['knock', 'knock', 'knock', 'ssh']);
	});

	it('refuses a corrupted administrator archive before activation', () => {
		const { root, run, attempts } = fixture();
		writeFileSync(join(root, `compatair-admin-${sha}.tar.gz`), 'corrupted');
		expect(run().status).not.toBe(0);
		expect(attempts()).toEqual(['knock', 'knock', 'knock', 'ssh']);
		expect(existsSync(join(root, 'activated'))).toBe(false);
		expect(readdirSync(join(root, 'received'))).toEqual([]);
	});

	it('does not receive any files while another operation holds the release lock', () => {
		const { root, lock, run, attempts } = fixture();
		writeFileSync(lock, '', { mode: 0o600 });
		const result = run({ TEST_HOLD_LOCK: '1' });
		expect(result.status).not.toBe(0);
		expect(result.stderr).toContain('Production release lock is busy');
		expect(attempts()).toEqual(['knock', 'knock', 'knock', 'ssh']);
		expect(existsSync(join(root, 'received'))).toBe(false);
	});

	it('does not replace a resident package when the transport is truncated', () => {
		const { root, run } = fixture();
		const received = join(root, 'received');
		mkdirSync(received, { mode: 0o700 });
		const old = join(received, `compatair-${sha}.tar.xz`);
		writeFileSync(old, 'previous package');
		expect(run({ TEST_TRUNCATED_TRANSFER: '1' }).status).not.toBe(0);
		expect(readFileSync(old, 'utf8')).toBe('previous package');
		expect(readdirSync(received)).toEqual([`compatair-${sha}.tar.xz`]);
	});

	it('rejects checksum records naming other files or adding a second entry', () => {
		const packageName = `compatair-${sha}.tar.xz`;
		const wrongPath = `/${'x'.repeat(packageName.length - 1)}`;
		for (const replacement of [`${'b'.repeat(64)}  ${wrongPath}\n`, `${'b'.repeat(64)}  ${packageName}\nextra\n`]) {
			const { root, run } = fixture();
			writeFileSync(join(root, `${packageName}.sha256`), replacement);
			expect(run().status).not.toBe(0);
			expect(readdirSync(join(root, 'received'))).toEqual([]);
		}
	});

	it('refuses a shared production root or a non-private receiver', () => {
		for (const directory of ['production', 'received']) {
			const { root, run } = fixture();
			const path = join(root, directory);
			if (directory === 'received') mkdirSync(path);
			chmodSync(path, 0o775);
			expect(run().status).not.toBe(0);
			expect(existsSync(join(root, 'activated'))).toBe(false);
			if (directory === 'received') expect(readdirSync(path)).toEqual([]);
			else expect(existsSync(join(root, 'received'))).toBe(false);
		}
	});

	it('rejects a symbolic or group-writable lock before receiving files', () => {
		for (const symlink of [true, false]) {
			const { root, lock, run } = fixture();
			if (symlink) {
				writeFileSync(join(root, 'unrelated'), 'leave intact');
				symlinkSync(join(root, 'unrelated'), lock);
			} else {
				writeFileSync(lock, '');
				chmodSync(lock, 0o660);
			}
			expect(run().status).not.toBe(0);
			expect(existsSync(join(root, 'received'))).toBe(false);
			if (symlink) expect(readFileSync(join(root, 'unrelated'), 'utf8')).toBe('leave intact');
		}
	});

	it('refuses missing release files before any network access', () => {
		const { root, run, attempts } = fixture();
		rmSync(join(root, `compatair-${sha}.tar.xz`));
		expect(run().status).not.toBe(0);
		expect(attempts()).toEqual([]);
	});

	it('refuses a missing rollback script before any network access', () => {
		const { root, run, attempts } = fixture();
		rmSync(join(root, 'scripts/rollback-remote.sh'));
		expect(run().status).not.toBe(0);
		expect(attempts()).toEqual([]);
	});

	it('refuses an absent validation timestamp before knocking or connecting', () => {
		const { root, run, attempts } = fixture();
		const result = run({ COMPATAIR_VALIDATION_STARTED_AT: '' });
		expect(result.status).toBe(2);
		expect(result.stderr).toContain('transport refused');
		expect(attempts()).toEqual([]);
		expect(existsSync(join(root, 'activated'))).toBe(false);
	});

	it('refuses transport when validation consumed its activation reserve', () => {
		const { root, run, attempts } = fixture();
		const result = run({ COMPATAIR_VALIDATION_STARTED_AT: String(Math.floor(Date.now() / 1000) - 3000) });
		expect(result.status).toBe(1);
		expect(result.stderr).toContain('transport requires 600 seconds');
		expect(attempts()).toEqual([]);
		expect(existsSync(join(root, 'activated'))).toBe(false);
	});

	it('refuses command injection in the deploy identity before any network access', () => {
		const { run, attempts } = fixture();
		expect(run({ DEPLOY_USER: "deploy-test'; exit 0; #" }).status).not.toBe(0);
		expect(attempts()).toEqual([]);
	});
});
