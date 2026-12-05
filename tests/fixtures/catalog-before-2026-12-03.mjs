import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { parseCatalogProductSource } from '../../scripts/lib/catalog-tooling.mjs';
import { technicalCardSvg } from '../../scripts/lib/technical-card.mjs';
import { compressorSchema, toolProfileSchema } from '../../src/domain/catalog.ts';

const root = new URL('../../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('src/data/imports/catalog-amendments-reviewed-2026-12-03-reserves.json', root), 'utf8'));
const amendments = new Map(manifest.rows.map(row => [row.id, row]));
const cards = new Map(manifest.technicalCards.map(card => [card.path, card]));
const sha256 = value => createHash('sha256').update(value).digest('hex');
const december5Bytes = readFileSync(new URL('src/data/imports/catalog-amendments-reviewed-2026-12-05.json', root));
assert.equal(sha256(december5Bytes), '6d2bf1f7335a432dc126fe5b8d7fa2d883ec00543581a1a044aef8a988220539', 'December 5 amendment manifest drift');
const december5Amendments = new Map(JSON.parse(december5Bytes).rows.map(row => [row.id, row]));

/**
 * @template {{ id: string }} Product
 * @param {Product} product
 * @returns {Product}
 */
export function beforeDecember3ReserveReview(product) {
	// Historical comparisons start from the live catalogue. Undo later reviews first.
	return reverseReview(beforeDecember5Review(product), amendments, 'December 3');
}

/**
 * @template {{ id: string }} Product
 * @param {Product} product
 * @returns {Product}
 */
export function beforeDecember5Review(product) {
	return reverseReview(product, december5Amendments, 'December 5');
}

/**
 * @template {{ id: string }} Product
 * @param {Product} product
 * @param {Map<string, { id: string, fields: string[], before: Record<string, unknown>, after: Record<string, unknown> }>} review
 * @param {string} day
 * @returns {Product}
 */
function reverseReview(product, review, day) {
	const row = review.get(product.id);
	if (!row) return product;

	const before = { ...product };
	for (const field of row.fields) {
		assert.deepEqual(product[field], row.after[field], `${day} current field drift: ${row.id}/${field}`);
		if (Object.hasOwn(row.before, field)) before[field] = structuredClone(row.before[field]);
		else delete before[field];
	}
	return before;
}

export function cardBeforeDecember3ReserveReview(path) {
	const current = readFileSync(new URL('public' + path, root));
	const card = cards.get(path);
	if (!card) return current;

	assert.equal(sha256(current), card.afterSha256, path);
	const row = amendments.get(card.id);
	const source = readFileSync(new URL(`src/data/products/${row.kind}/${row.id}.ts`, root), 'utf8');
	const product = beforeDecember3ReserveReview(parseCatalogProductSource(row.kind, source));
	const schema = row.kind === 'compressors' ? compressorSchema : toolProfileSchema;
	const previous = Buffer.from(technicalCardSvg(schema.parse(product), row.kind));
	assert.equal(sha256(previous), card.beforeSha256, path);
	return previous;
}
