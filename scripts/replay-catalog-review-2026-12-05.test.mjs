import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { it, expect } from 'vitest';
import { beforeDecember5Review } from '../tests/fixtures/catalog-before-2026-12-03.mjs';
import { parseCatalogProductSource } from './lib/catalog-tooling.mjs';
import { compressorSchema, toolProfileSchema } from '../src/domain/catalog';
import { evaluateCompatibility as evaluateNative, resolveAvailableFad as resolveNativeFad } from '../src/domain/compatibility';
import { createRuntimeCatalog } from '../src/domain/runtime-catalog';
import { evaluateCompatibility as evaluateRuntime, resolveAvailableFad as resolveRuntimeFad } from '../server/air-compatibility.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const { rows, evidenceHistoryAppend } = JSON.parse(read('src/data/imports/catalog-amendments-reviewed-2026-12-05.json'));
const source = (kind,id) => read('src/data/products/' + kind + '/' + id + '.ts');
const parse = (kind,id,schema) => schema.parse(parseCatalogProductSource(kind,source(kind,id)));
const referenceCompressor = parse('compressors','ceccato-csm-20-cuve-500-l-secheur-et-filtres-8-bar',compressorSchema);
const referenceTool = parse('tools','pistolet-peinture-ani-f160-s-sp-h2-hps-buse-1-4',toolProfileSchema);
const pair = (compressor,tool) => createRuntimeCatalog([compressor],[tool],'2026-12-05','a'.repeat(64));
const sha256 = value => createHash('sha256').update(value).digest('hex');

it.each(rows)('replays the exact amendment and retains the original evidence for $id', row => {
	const current = source(row.kind,row.id);
	expect(sha256(current)).toBe(row.afterFileSha256);
	const product = parseCatalogProductSource(row.kind,current);
	expect(product.evidence.slice(0,row.before.evidence.length)).toEqual(row.before.evidence);
	expect(product.evidence).toEqual(row.after.evidence);
	const historical = beforeDecember5Review(product);
	for (const field of row.fields) {
		expect(Object.hasOwn(historical, field)).toBe(Object.hasOwn(row.before, field));
		expect(historical[field]).toEqual(row.before[field]);
	}
	expect(() => beforeDecember5Review({ ...product, evidence: product.evidence.slice(1) }))
		.toThrow(`December 5 current field drift: ${row.id}/evidence`);
});

it('extends the immutable evidence history with the five reviewed primary references', () => {
	const { events } = JSON.parse(read('src/data/evidence-history.snapshot.json'));
	const { previousEventCount, previousEventsSha256, addedEvents } = evidenceHistoryAppend;
	expect(sha256(JSON.stringify(events.slice(0,previousEventCount)))).toBe(previousEventsSha256);
	const actual = events.slice(previousEventCount,previousEventCount+addedEvents);
	const expected = rows.flatMap(row => row.after.evidence.slice(row.before.evidence.length).map(evidence => [evidence.id,[row.id,evidence]]));
	expect(actual).toHaveLength(5);
	expect(new Map(actual.map(event => [event.evidenceId,[event.productId,event.snapshot]]))).toEqual(new Map(expected));
});

it.each(rows.filter(row => row.kind === 'tools'))('keeps unsourced pressure and flow outside both sizing engines for $id', row => {
	const tool = parse('tools',row.id,toolProfileSchema);
	const runtime = pair(referenceCompressor,tool);
	expect(tool.workingPressureBar).toEqual({});
	expect(runtime.tools[0].workingPressureBar).toEqual({});
	expect(runtime.tools[0].airflowLpm).toBeUndefined();
	const verdict = evaluateNative(referenceCompressor,tool);
	expect(verdict).toMatchObject({verdict:'insufficient_data',limitingFactor:'data'});
	expect(verdict.requiredFadLpm).toBeUndefined();
	expect(evaluateRuntime(runtime.compressors[0],runtime.tools[0])).toEqual(verdict);
});

it.each(rows.filter(row => row.kind === 'compressors'))('keeps the documented 8 bar FAD and removes the unverified cycle for $id', row => {
	const compressor = parse('compressors',row.id,compressorSchema);
	const runtime = pair(compressor,referenceTool);
	expect(compressor.dutyCycle).toBeUndefined();
	expect(runtime.compressors[0].dutyCycle).toBeUndefined();
	const expected = {litersPerMinute:1620,basis:'exact',referencePressureBar:8};
	expect(resolveNativeFad(compressor,8)).toEqual(expected);
	expect(resolveRuntimeFad(runtime.compressors[0],8)).toEqual(expected);
	expect(resolveRuntimeFad(runtime.compressors[0],9)).toBeUndefined();
	expect(evaluateRuntime(runtime.compressors[0],runtime.tools[0])).toEqual(evaluateNative(compressor,referenceTool));
});
