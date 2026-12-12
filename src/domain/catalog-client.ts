import { z } from 'zod';
import { CALCULATION_VERSION } from '../../server/air-sizing.mjs';
import { compressorSchema, toolProfileSchema } from './catalog';
import { runtimeCatalogSchema, type RuntimeCatalog } from './runtime-catalog';

const searchSchema = z.object({
 catalogVersion: z.string().regex(/^[a-f0-9]{64}$/), catalogVerifiedAt: z.iso.date(),
 items: z.array(z.object({ id: z.string().regex(/^[a-z0-9-]{1,160}$/), type: z.enum(['compressor', 'tool']), title: z.string().max(500), identifiers: z.array(z.string().max(500)).max(100), demand: z.record(z.string(), z.union([z.string(), z.number()])).optional() })).max(50),
});
async function request(path: string, params: URLSearchParams, signal?: AbortSignal) {
 const timeout = AbortSignal.timeout(15_000);
 const response = await fetch(`/api/v1/search/${path}?${params}`, { headers: { Accept: 'application/json' }, signal: signal ? AbortSignal.any([signal, timeout]) : timeout });
 if (response.status === 409) throw new Error('Le catalogue a changé. Rechargez la page pour utiliser une seule version.');
 if (!response.ok) throw new Error('Les références demandées sont momentanément indisponibles.');
 const value = await response.json();
 if (value?.calculationVersion !== CALCULATION_VERSION) throw new Error('Le moteur a changé. Rechargez la page avant de poursuivre ce calcul.');
 return value;
}
export async function searchCatalogProducts(query: string, type: 'compressor' | 'tool') {
 return searchSchema.parse(await request('catalog', new URLSearchParams({ q: query, type, limit: '20' })));
}
export async function loadRuntimeProducts(ids: string[], catalogVersion?: string): Promise<RuntimeCatalog> {
 const unique = [...new Set(ids.filter(id => id && id !== 'custom'))];
 if (!unique.length || unique.length > 50) throw new Error('Sélection de références invalide.');
 const catalog = runtimeCatalogSchema.parse(await request('products', new URLSearchParams({ ids: unique.join(','), ...(catalogVersion ? { catalogVersion } : {}) })));
 const received = [...catalog.compressors, ...catalog.tools].map(item => item.id);
 if (received.length !== unique.length || new Set(received).size !== unique.length || unique.some(id => !received.includes(id)) || (catalogVersion && catalog.catalogVersion !== catalogVersion)) throw new Error('Les références reçues ne correspondent pas à cette configuration.');
 return catalog;
}
export async function loadCandidateCompressors(need: { requiredPressureBar: number; peakFlowLpm: number; averageFlowLpm: number; recommendedFadLpm: number }, context: { powerSupply: string; mobility: string; maximumBudgetEur?: number }, catalogVersion?: string) {
 const value = await request('alternatives', new URLSearchParams({ pressure: String(need.requiredPressureBar), flow: String(need.peakFlowLpm), average: String(need.averageFlowLpm), recommended: String(need.recommendedFadLpm), ...(context.maximumBudgetEur !== undefined ? { budget: String(context.maximumBudgetEur) } : {}), phase: context.powerSupply === 'single-phase-230v' ? 'single-phase' : 'any', mobility: context.mobility, limit: '50', ...(catalogVersion ? { catalogVersion } : {}) }));
 return { catalog: runtimeCatalogSchema.parse(value), selection: z.object({ eligible: z.number().int().nonnegative(), returned: z.number().int().min(0).max(50), exhaustive: z.boolean() }).parse(value.selection) };
}

export async function loadConfigurationProducts(configuration: { selectedCompressor?: string; demands: { id: string }[]; catalogVersion?: string; calculationVersion?: string }, extraIds: string[] = []): Promise<RuntimeCatalog> {
 if (configuration.calculationVersion && configuration.calculationVersion !== CALCULATION_VERSION) throw new Error('Ce lien utilise une autre version du moteur. Ouvrez le Passeport original ou recommencez une configuration avec le moteur actuel.');
 const ids = [...new Set([configuration.selectedCompressor, ...configuration.demands.map(item => item.id), ...extraIds].filter((id): id is string => Boolean(id) && id !== 'custom'))];
 return ids.length ? loadRuntimeProducts(ids, configuration.catalogVersion) : runtimeCatalogSchema.parse(await request('metadata', new URLSearchParams()));
}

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
