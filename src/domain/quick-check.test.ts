import { afterEach, describe, expect, it, vi } from 'vitest';
import rawTool from '../data/products/tools/ponceuse-excentrique-einhell-tc-pe-150';
import rawMachine from '../data/products/compressors/einhell-te-ac-430-90-10';
import tooSmall from '../data/products/compressors/einhell-tc-ac-190-24-8';
import missingCycle from '../data/products/compressors/einhell-tc-ac-420-50-10-v';
import { compressorSchema, toolProfileSchema } from './catalog';
import { checkProducts, relatedProducts, suggestProducts } from './catalog-client';
import { CALCULATION_VERSION } from '../../server/air-sizing.mjs';
import { describePair, example, ratedFlow } from './quick-check';
import { readTrials, storeTrials, trialLimit } from './trials';

const tool = toolProfileSchema.parse(rawTool);
const machine = compressorSchema.parse(rawMachine);
const catalogVersion = 'a'.repeat(64);
const edition = { catalogVersion, calculationVersion: CALCULATION_VERSION, catalogVerifiedAt: '2026-10-08' };
const response = (values: object) => Response.json({ ...edition, ...values });
afterEach(() => vi.unstubAllGlobals());

describe('Vérification rapide', () => {
	it('utilise le résultat interpolé et sépare le besoin de la réserve conseillée', () => {
		expect([tool.id, machine.id]).toEqual([example.tool, example.compressor]);
		const { result, tone } = describePair(tool, machine);
		expect(tone).toBe('ok');
		expect(result).toMatchObject({ averageDemandLpm: 100, requiredFadLpm: 125, availableFadBasis: 'interpolated' });
		expect(ratedFlow(result)).toBe('≈ 202,3 L/min');
	});
	it('distingue débit insuffisant, pression trop basse et durée inconnue', () => {
		const deficit = describePair(tool, compressorSchema.parse(tooSmall));
		expect(deficit.tone).toBe('bad');
		expect(deficit.explanation).toContain('40,3 L/min');
		expect(describePair(tool, { ...machine, maxPressureBar: 5 }).label).toBe('Pression insuffisante');
		expect(describePair(tool, compressorSchema.parse(missingCycle))).toMatchObject({ tone: 'wait', heading: 'Durée à confirmer.' });
	});
	it('ne transforme ni une borne insuffisante ni le débit aspiré en résultat concluant', () => {
		const bound = describePair(tool, { ...machine, fadCurve: [{ pressureBar: 7, litersPerMinute: 60 }] });
		expect(bound.tone).toBe('wait');
		expect(ratedFlow(bound.result)).toBe('≥ 60 L/min');
		expect(describePair(tool, { ...machine, fadCurve: [] }).tone).toBe('wait');
		expect(describePair(tool, { ...machine, confidence: 'D' }).tone).toBe('wait');
	});
	it('ne suppose pas un volume mesurable pour un débit non qualifié', () => {
		const variable = toolProfileSchema.parse({ ...tool, demandModel: 'variable-volume', demandExplanation: 'La consommation en charge est inconnue.' });
		expect(describePair(variable, machine)).toMatchObject({ tone: 'wait', heading: 'Consommation à confirmer.' });
	});
	it('demande la cadence ou la consommation en charge quand elles manquent', () => {
		const perAction = toolProfileSchema.parse({ ...tool, demandModel: 'per-action', airPerActionLiters: 1.2, actionLabel: 'coup' });
		expect(describePair(perAction, machine)).toMatchObject({ tone: 'wait', heading: 'À quelle cadence ?' });
		for (const airflowBasis of ['average', 'unqualified', 'free-speed']) {
			const result = describePair(toolProfileSchema.parse({ ...tool, airflowBasis }), machine);
			expect(result.tone).toBe('wait');
			expect(result.result.averageDemandLpm).toBeUndefined();
		}
	});
});

describe('Catalogue et mémoire des essais', () => {
	it('lie la recherche et les fiches à la même édition', async () => {
		const request = vi.fn()
			.mockResolvedValueOnce(response({ items: [{ type: 'tool', id: tool.id, title: tool.label, identifiers: [] }] }))
			.mockResolvedValueOnce(response({ tools: [tool], compressors: [] }));
		vi.stubGlobal('fetch', request);
		const search = await suggestProducts('4133330', 'tool', new AbortController().signal);
		expect(search.hits).toEqual([tool]);
		expect(request.mock.calls[1][0]).toContain('catalogVersion=' + catalogVersion);
	});
	it('rejette les images externes, les lots incomplets et les suggestions périmées', async () => {
		vi.stubGlobal('fetch', vi.fn()
			.mockResolvedValueOnce(response({ tools: [{ ...tool, image: { ...tool.image, src: 'https://example.org/a.png' } }], compressors: [] }))
			.mockResolvedValueOnce(response({ tools: [tool], compressors: [] }))
			.mockResolvedValueOnce(response({ tools: [tool], compressors: [machine], catalogVersion: 'b'.repeat(64) })));
		await expect(checkProducts([tool.id])).rejects.toThrow();
		await expect(checkProducts([tool.id, machine.id])).rejects.toThrow('références');
		await expect(relatedProducts(tool.id, catalogVersion, new AbortController().signal)).rejects.toThrow('périmée');
	});
	it('borne les essais, ignore les entrées invalides et tolère le stockage bloqué', () => {
		vi.stubGlobal('sessionStorage', {
			getItem: () => JSON.stringify([null, { tool: '../bad', compressor: 'x' }, { ...example, extra: true }]),
			setItem: () => { throw new Error('bloqué'); },
		});
		expect(readTrials()).toEqual([example]);
		expect(storeTrials([example])).toBe(false);
		expect(storeTrials(Array(trialLimit + 1).fill(example))).toBe(false);
	});
});
