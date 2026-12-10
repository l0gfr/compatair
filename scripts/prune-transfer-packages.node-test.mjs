import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, linkSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, symlinkSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { test } from 'node:test';
import { planRetention, pruneTransferPackages, recordPrevious } from './prune-releases.mjs';

const sha = number => number.toString(16).padStart(40, '0');
const active = sha(106);
const previous = sha(105);
const second = sha(104);
const older = sha(103);
const another = sha(102);
const evicted = sha(101);
const nativeFifth = sha(100);
const september = '8a44bd7dcb64c037de310363c10db1236927bc36';
const primary = 'RELEASE_RETENTION.json';
const transfers = 'RELEASE_TRANSFER_RETENTION.json';

function readMarker(root, marker) {
	return JSON.parse(readFileSync(join(root, marker), 'utf8'));
}

function installed(root, release, mtime) {
	const path = join(root, 'releases', release);
	mkdirSync(join(path, '_server'), { recursive: true });
	mkdirSync(join(path, 'data'));
	writeFileSync(join(path, 'index.html'), `<html>${release}</html>`);
	writeFileSync(join(path, 'data', 'release.json'), JSON.stringify({ schemaVersion: '1.0.0', gitSha: release }));
	writeFileSync(join(path, '_server', 'catalog.sqlite'), 'fixture catalogue');
	for (const name of ['mcp-core.mjs', 'mcp-server.mjs']) writeFileSync(join(path, '_server', name), 'export {};\n');
	utimesSync(path, mtime, mtime);
	return path;
}

function serve(root, release) {
	rmSync(join(root, 'current'), { force: true });
	symlinkSync(`releases/${release}`, join(root, 'current'));
	writeFileSync(join(root, 'DEPLOYED_SHA'), `${release}\n`);
}

function fixture(t) {
	const root = realpathSync(mkdtempSync(join(tmpdir(), 'compatair-transfer-retention-')));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	const artifacts = join(root, 'transfer');
	mkdirSync(artifacts, { mode: 0o700 });
	for (const [release, mtime] of [[active, 600], [previous, 500], [second, 100], [older, 400], [another, 300], [nativeFifth, 250], [evicted, 200]]) {
		installed(root, release, mtime);
	}
	for (const release of [active, previous, second]) packages(artifacts, release);
	serve(root, previous);
	writeFileSync(join(root, primary), JSON.stringify({ current: previous, previous: second }));
	return { root, artifacts };
}

function activate(root) {
	serve(root, active);
	recordPrevious(root, previous, active);
}

function packages(artifacts, release) {
	const names = [];
	for (const name of [`compatair-${release}.tar.xz`, `compatair-${release}.tar.gz`, `compatair-admin-${release}.tar.gz`]) {
		const contents = `fixture package: ${name}\n`;
		const checksum = createHash('sha256').update(contents).digest('hex');
		writeFileSync(join(artifacts, name), contents);
		writeFileSync(join(artifacts, `${name}.sha256`), `${checksum}  ${name}\n`);
		names.push(name, `${name}.sha256`);
	}
	return names;
}

function assertNoRemoval(root, artifacts) {
	const before = readdirSync(artifacts).sort();
	let result;
	try {
		result = pruneTransferPackages(root, artifacts);
	} catch {
		// Invalid evidence may be reported by refusal instead of an empty plan.
	}
	if (result) assert.deepEqual(result.deleted, []);
	assert.deepEqual(readdirSync(artifacts).sort(), before);
}

test('a verified activation migrates the coherent legacy predecessor and preserves the primary marker schema', t => {
	const { root } = fixture(t);
	assert.equal(existsSync(join(root, transfers)), false);
	activate(root);
	assert.deepEqual(readMarker(root, primary), { current: active, previous });
	assert.deepEqual(readMarker(root, transfers), { current: active, previous, second });
	assert.ok(planRetention(root).retained.includes(second), 'the second rollback is older than the unprotected release selected for eviction');
	assert.ok(planRetention(root).retained.includes(nativeFifth), 'protecting the second rollback must not evict an otherwise retained release');
	assert.ok(planRetention(root).removed.some(release => release.sha === evicted));

	recordPrevious(root, active, active);
	assert.deepEqual(readMarker(root, primary), { current: active, previous });
	assert.deepEqual(readMarker(root, transfers), { current: active, previous, second });
});

test('prunes only exact surplus transfer files while all installed release trees stay intact', t => {
	const { root, artifacts } = fixture(t);
	activate(root);
	for (const release of [active, previous, second, evicted, sha(999)]) packages(artifacts, release);
	const eligible = packages(artifacts, older).sort();
	writeFileSync(join(artifacts, `compatair-${older}.tar.xz.other`), 'different artifact');
	writeFileSync(join(artifacts, 'deploy-remote.sh'), 'deployment helper');
	const names = readdirSync(artifacts).sort();
	const releases = join(root, 'releases');
	const installedBefore = readdirSync(releases).sort();
	const allocated = eligible.reduce((bytes, name) => bytes + lstatSync(join(artifacts, name)).blocks * 512, 0);

	const result = pruneTransferPackages(root, artifacts);
	assert.deepEqual(result.verifiedRetained, { current: active, previous, second });
	assert.deepEqual(result.deleted.map(name => basename(name)).sort(), eligible);
	assert.equal(result.allocatedBytes, allocated);
	assert.deepEqual(readdirSync(artifacts).sort(), names.filter(name => !eligible.includes(name)));
	assert.deepEqual(readdirSync(releases).sort(), installedBefore);
	for (const release of installedBefore) {
		assert.equal(readFileSync(join(releases, release, '_server', 'catalog.sqlite'), 'utf8'), 'fixture catalogue');
	}
});

test('September and noncanonical aliases are preserved even with an installed matching release', t => {
	const { root, artifacts } = fixture(t);
	installed(root, september, 350);
	activate(root);
	assert.ok(planRetention(root).retained.includes(september));
	const septemberNames = packages(artifacts, september).sort();
	packages(artifacts, september.toUpperCase());
	writeFileSync(join(artifacts, `compatair-${september}.tar.xz.saved`), 'historical alias');
	const protectedNames = readdirSync(artifacts).sort();
	const eligible = packages(artifacts, older).sort();
	const result = pruneTransferPackages(root, artifacts);
	assert.deepEqual(result.deleted.map(name => basename(name)).sort(), eligible);
	assert.deepEqual(result.septemberPackages.sort(), septemberNames);
	assert.deepEqual(readdirSync(artifacts).sort(), protectedNames);
	const retry = pruneTransferPackages(root, artifacts);
	assert.deepEqual(retry.verifiedRetained, { current: active, previous, second });
	assert.deepEqual(retry.septemberPackages.sort(), septemberNames);
	assert.deepEqual(retry.deleted, []);

	const septemberRelease = join(root, 'releases', september);
	utimesSync(septemberRelease, 50, 50);
	const legacy = planRetention(root, { artifacts }, false);
	assert.ok(legacy.removed.some(release => release.sha === september));
	assert.ok(legacy.archives.every(archive => archive.sha !== september));
});

test('a legacy marker without an independently verified second rollback leaves transfer files alone', t => {
	const { root, artifacts } = fixture(t);
	packages(artifacts, older);
	assertNoRemoval(root, artifacts);
	assert.equal(existsSync(join(root, transfers)), false);
	activate(root);
	rmSync(join(root, 'releases', second, '_server', 'catalog.sqlite'));
	assertNoRemoval(root, artifacts);
});

test('a missing or damaged retained package blocks removal', async t => {
	for (const damage of ['missing', 'checksum', 'bytes']) {
		await t.test(damage, t => {
			const { root, artifacts } = fixture(t);
			activate(root);
			packages(artifacts, older);
			const path = join(artifacts, `compatair-${second}.tar.xz`);
			if (damage === 'missing') {
				rmSync(path);
				rmSync(join(artifacts, `compatair-${second}.tar.gz`));
			} else if (damage === 'checksum') {
				writeFileSync(`${path}.sha256`, `${'a'.repeat(64)}  wrong.tar.xz\n`);
			} else {
				writeFileSync(path, 'corrupted after the last deployment');
			}
			assert.throws(() => pruneTransferPackages(root, artifacts), /retained package|retained checksum/i);
			assert.ok(existsSync(join(artifacts, `compatair-${older}.tar.xz`)));
		});
	}
});

test('returning to the previous SHA keeps a distinct second rollback', t => {
	const { root } = fixture(t);
	activate(root);
	serve(root, previous);
	recordPrevious(root, active, previous);
	assert.deepEqual(readMarker(root, primary), { current: previous, previous: active });
	assert.deepEqual(readMarker(root, transfers), { current: previous, previous: active, second });
});

test('unsafe file identity or missing catalogue evidence leaves the archive and sidecar intact', async t => {
	for (const [description, invalidate] of [
		['symlink to protected package', ({ artifacts, candidate }) => {
			const protectedPackage = join(artifacts, `compatair-${september}.tar.xz`);
			writeFileSync(protectedPackage, 'historical package');
			rmSync(candidate);
			symlinkSync(protectedPackage, candidate);
		}],
		['hardlink to protected package', ({ artifacts, candidate }) => {
			linkSync(candidate, join(artifacts, `compatair-${september}.tar.xz`));
		}],
		['missing installed catalogue', ({ root }) => {
			rmSync(join(root, 'releases', older, '_server', 'catalog.sqlite'));
		}],
		['empty installed homepage', ({ root }) => {
			writeFileSync(join(root, 'releases', older, 'index.html'), '');
		}],
		['wrong installed release proof', ({ root }) => {
			writeFileSync(join(root, 'releases', older, 'data', 'release.json'), JSON.stringify({ schemaVersion: '1.0.0', gitSha: active }));
		}],
	]) {
		await t.test(description, subtest => {
			const { root, artifacts } = fixture(subtest);
			activate(root);
			const name = `compatair-${older}.tar.xz`;
			const candidate = join(artifacts, name);
			writeFileSync(candidate, 'fixture archive');
			writeFileSync(`${candidate}.sha256`, `${createHash('sha256').update('fixture archive').digest('hex')}  ${name}\n`);
			invalidate({ root, artifacts, candidate });
			assertNoRemoval(root, artifacts);
		});
	}
});
