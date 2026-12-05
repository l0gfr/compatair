import { beforeReservedOctober31Followup } from './reviewed-catalog-amendments-2026-10-31-reserved.mjs';
import { beforeDecember5Review } from '../../tests/fixtures/catalog-before-2026-12-03.mjs';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { compressors, tools } from '../../src/data/catalog';
import { evaluateCompatibility } from '../../server/air-compatibility.mjs';
import { applyReviewedCompressorDuty } from './reviewed-compressor-duty.mjs';

const reviewed = JSON.parse(readFileSync(new URL('../../src/data/imports/compressor-duty-reviewed-2026-09-27.json', import.meta.url), 'utf8'));
describe('reviewed continuous-duty evidence', () => {
 it('preserves the 379 historical identities and the explicitly withdrawn ABAC duty claim', () => {
  expect(reviewed.rows.filter(row => row.brand === 'ABAC')).toHaveLength(267);
  expect(reviewed.rows.filter(row => row.brand === 'Fini')).toHaveLength(112);
  for (const row of reviewed.rows) {
   const product = beforeReservedOctober31Followup(beforeDecember5Review(compressors.find(item => item.id === row.id)));
   expect(product, row.id).toMatchObject({ brand: row.brand, model: row.model, mpn: row.mpn });
   const source = reviewed.sources.find(item => item.id === row.sourceId);
   if (['abac-formula-e-11-13-400-50', 'abac-formula-e-11-8-400-50', 'abac-formula-e-5-5-10-400-50', 'abac-formula-e-5-5-8-400-50', 'abac-formula-e-7-5-10-400-50', 'abac-formula-e-7-5-13-400-50'].includes(row.id)) {
    expect(product.dutyCycle).toBeUndefined();
    expect(product.fieldSources.dutyCycle).toBeUndefined();
    expect(product.editorial.limitations.join(' ')).toContain(row.id !== 'abac-formula-e-11-13-400-50' ? 'taux de marche du groupe complet reste à confirmer' : 'jusqu’à 100 %');
    expect(product.evidence.some(item => item.sourceUrl === source.url && item.retrievedAt === '2026-09-27')).toBe(true);
    continue;
   }
   expect(product.dutyCycle, row.id).toBe(1);
   const evidence = product.evidence.find(item => product.fieldSources.dutyCycle.includes(item.id));
   expect(evidence).toMatchObject({ sourceUrl: source.url, retrievedAt: '2026-09-27', sourceType: 'manufacturer' });
   expect(product.editorial.limitations.join(' ')).not.toContain('Le taux de marche continu n’est pas établi');
  }
 });
 it('never infers duty from a brand or technology and rejects contradictory identities or values', () => {
  const unknown = { id: 'abac-unreviewed-screw', brand: 'ABAC' };
  expect(applyReviewedCompressorDuty(unknown)).toBe(unknown);
  expect(unknown.dutyCycle).toBeUndefined();
  const product = compressors.find(item => item.id === reviewed.rows[0].id);
  expect(() => applyReviewedCompressorDuty({ ...product, mpn: 'different' })).toThrow('Identité');
  expect(() => applyReviewedCompressorDuty({ ...product, dutyCycle: .5 })).toThrow('contradictoire');
  expect(applyReviewedCompressorDuty(structuredClone(product))).toEqual(product);
 });
 it('unblocks proven supply while preserving average-only and pressure-bound guards', () => {
  const product = compressors.find(item => item.id === 'abac-formula-11-10-400-50');
  const tool = tools.find(item => item.id === 'chicago-pneumatic-cp7748');
  expect(evaluateCompatibility({ ...product, dutyCycle: undefined }, tool).verdict).toBe('insufficient_data');
  expect(evaluateCompatibility(product, tool).verdict).toBe('continuous');
  expect(evaluateCompatibility(product, { ...tool, airflowLpm: { min: 2000, typical: 2000, max: 2000 } }).verdict).toBe('insufficient_data');
  expect(evaluateCompatibility(product, tools.find(item => item.id === 'm7-nc-4610')).verdict).toBe('insufficient_data');
 });
});
