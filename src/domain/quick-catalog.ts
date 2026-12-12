import { z } from 'zod';
import { compressorSchema, toolProfileSchema } from './catalog';
import { request, searchSchema } from './catalog-client';

// A few complete records are enough for a photographed, sourced comparison.
// Keep the full catalogue off the client and bind each batch to the same edition.
const checkSchema = searchSchema.pick({ catalogVersion: true, catalogVerifiedAt: true }).extend({
	compressors: z.array(compressorSchema).max(24),
	tools: z.array(toolProfileSchema).max(24),
});

export async function checkProducts(ids: string[], catalogVersion?: string, signal?: AbortSignal) {
	const unique = [...new Set(ids)];
	if (!unique.length || unique.length > 24 || unique.some(id => !/^[a-z0-9-]{1,160}$/.test(id))) throw new Error('Sélection invalide.');
	const params = new URLSearchParams({ ids: unique.join(',') });
	if (catalogVersion) params.set('catalogVersion', catalogVersion);
	const data = checkSchema.parse(await request('products', params, signal));
	const records = [...data.tools, ...data.compressors];
	const byId = new Map(records.map(item => [item.id, item]));
	if ((catalogVersion && data.catalogVersion !== catalogVersion) || records.length !== unique.length || unique.some(id => !byId.has(id))) {
		throw new Error('Les références ont changé. Relancez la recherche.');
	}
	return { ...data, ordered: unique.map(id => byId.get(id)!) };
}

const suggestionSchema = searchSchema.extend({ nextCursor: z.string().regex(/^[A-Za-z0-9_-]{1,1024}$/).optional() });

export async function suggestProducts(query: string, type: 'compressor' | 'tool' | undefined, signal: AbortSignal, cursor?: string) {
	const params = new URLSearchParams({ q: query, limit: '6' });
	if (type) params.set('type', type);
	if (cursor) params.set('cursor', cursor);
	const { items, catalogVersion, nextCursor } = suggestionSchema.parse(await request('catalog', params, signal));
	const hits = items.length ? (await checkProducts(items.map(item => item.id), catalogVersion, signal)).ordered : [];
	if (hits.some((item, index) => ('demandModel' in item ? 'tool' : 'compressor') !== (type ?? items[index].type))) throw new Error('Catégorie incohérente.');
	return { hits, nextCursor, catalogVersion };
}

export async function relatedProducts(id: string, catalogVersion: string, signal: AbortSignal) {
	const params = new URLSearchParams({ id, catalogVersion });
	const data = checkSchema.parse(await request('related', params, signal));
	if (data.catalogVersion !== catalogVersion || data.tools.length !== 1 || data.tools[0].id !== id) throw new Error('Sélection périmée.');
	return data.compressors;
}
