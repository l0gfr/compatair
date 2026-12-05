import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { compressorSchema, toolProfileSchema } from '../src/domain/catalog.ts';
import { buildCatalogProductSource, parseCatalogProductSource } from './lib/catalog-tooling.mjs';
import { technicalCardSvg } from './lib/technical-card.mjs';

const root = new URL('../', import.meta.url);
const manifestFile = new URL('src/data/imports/catalog-amendments-reviewed-2026-12-05.json', root);
const digest = value => createHash('sha256').update(value).digest('hex');
const hash = /^[a-f0-9]{64}$/;
const date = '2026-12-05';
const command = process.argv[2] ?? '--check';
assert(process.argv.length <= 3 && ['--check', '--apply'].includes(command), 'Use --check or --apply');
const manifest = JSON.parse(await readFile(manifestFile, 'utf8'));
assert.equal(manifest.schemaVersion, 1);
assert.equal(manifest.reviewedOnParisDay, date);
assert.equal(manifest.sourceReleaseSha, 'bb2350b60357b0b7ae44938362e2b6b3419cf5ca');
assert(manifest.rows.length === 4);
const seen = new Set();
const changes = [];

for (const row of manifest.rows) {
	assert(/^[a-z0-9-]+$/.test(row.id) && !seen.has(row.id), 'Invalid or duplicate catalogue identity');
	seen.add(row.id);
	assert(['tools', 'compressors'].includes(row.kind));
	assert(hash.test(row.beforeFileSha256) && hash.test(row.afterFileSha256));
	assert(row.sources.length && row.sources.every(source => new URL(source.url).protocol === 'https:' && hash.test(source.sha256)));
	assert.deepEqual(row.after.evidence.slice(0, row.before.evidence.length), row.before.evidence);
	assert(row.after.evidence.length > row.before.evidence.length);
	const file = new URL('src/data/products/' + row.kind + '/' + row.id + '.ts', root);
	const current = await readFile(file, 'utf8');
	const currentHash = digest(current);
	assert(currentHash === row.beforeFileSha256 || currentHash === row.afterFileSha256, 'Unexpected catalogue state: ' + row.id);
	const parsed = parseCatalogProductSource(row.kind, current);
	const expected = currentHash === row.beforeFileSha256 ? row.before : row.after;
	for (const key of row.fields) assert.deepEqual(parsed[key], expected[key], row.id + '.' + key);
	const next = { ...parsed };
	for (const key of row.fields) {
		if (Object.hasOwn(row.after, key)) next[key] = row.after[key];
		else delete next[key];
	}
	for (const key of ['id', 'slug', 'brand', 'model', 'mpn']) assert.equal(next[key], parsed[key]);
	assert(/^[\t ]{1,8}$/.test(row.indentation) && typeof row.blankLineBeforeExport === 'boolean');
	const source = buildCatalogProductSource(row.kind, next, row.indentation);
	const nextSource = row.blankLineBeforeExport ? source : source.replace(';\n\nexport default product;\n', ';\nexport default product;\n');
	assert.equal(digest(nextSource), row.afterFileSha256, row.id);
	const product = (row.kind === 'compressors' ? compressorSchema : toolProfileSchema).parse(next);
	if (command === '--check') assert.equal(currentHash, row.afterFileSha256, 'Catalogue amendment not applied: ' + row.id);
	if (currentHash === row.beforeFileSha256) changes.push({ file, bytes: nextSource });
	if (product.image.src.endsWith('.svg') && product.image.sourceLabel.startsWith('Carte technique CompatAir')) {
		assert(/^\/images\/products\/[a-z0-9][a-z0-9._-]*\.svg$/.test(product.image.src));
		const card = new URL('public' + product.image.src, root);
		const svg = technicalCardSvg(product, row.kind);
		if (command === '--check') {
			assert.equal(await readFile(card, 'utf8'), svg, 'Technical card drift: ' + row.id);
		} else {
			try {
				assert.equal(await readFile(card, 'utf8'), svg, 'Technical card already exists with different contents: ' + row.id);
			} catch (error) {
				if (error.code !== 'ENOENT') throw error;
				changes.push({ file: card, bytes: svg });
			}
		}
	}
}

for (const change of changes) await writeFile(change.file, change.bytes);
console.log(JSON.stringify({ records: manifest.rows.length, filesUpdated: changes.length }));
