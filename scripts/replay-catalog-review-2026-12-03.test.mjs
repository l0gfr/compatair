import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { parseCatalogProductSource } from './lib/catalog-tooling.mjs';
import { compressorSchema, toolProfileSchema } from '../src/domain/catalog';
import { evaluateCompatibility as evaluateNative, resolveAvailableFad as resolveNativeFad } from '../src/domain/compatibility';
import { createRuntimeCatalog, runtimeCatalogSchema } from '../src/domain/runtime-catalog';
import { evaluateCompatibility as evaluateRuntime, resolveAvailableFad as resolveRuntimeFad } from '../server/air-compatibility.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const { rows, evidenceHistoryAppend } = JSON.parse(read('src/data/imports/catalog-amendments-reviewed-2026-12-03-reserves.json'));
const productSource = (kind, id) => read('src/data/products/' + kind + '/' + id + '.ts');
const product = (kind, id) => parseCatalogProductSource(kind, productSource(kind, id));
const sampleCompressor = compressorSchema.parse(product('compressors', 'ceccato-csm-20-cuve-500-l-secheur-et-filtres-8-bar'));
const sampleTool = toolProfileSchema.parse(product('tools', 'ponceuse-bande-vessel-gt-bs12'));

function runtimePair(compressor, tool) {
	const runtime = createRuntimeCatalog([compressor], [tool], '2026-12-03', 'a'.repeat(64));
	return runtimeCatalogSchema.parse(JSON.parse(JSON.stringify(runtime)));
}

it.each(rows)('matches the attested current record and keeps historical evidence for $id', row => {
	const source = productSource(row.kind, row.id);
	expect(createHash('sha256').update(source).digest('hex')).toBe(row.afterFileSha256);
	const amended = parseCatalogProductSource(row.kind, source);
	expect(amended.evidence.slice(0, row.before.evidence.length)).toEqual(row.before.evidence);
	expect(amended.evidence.length).toBeGreaterThan(row.before.evidence.length);
});

it('preserves the published evidence history and appends exactly the reviewed sources', () => {
	const { events } = JSON.parse(read('src/data/evidence-history.snapshot.json'));
	const { previousEventCount, previousEventsSha256, addedEvents } = evidenceHistoryAppend;
	const prior = events.slice(0, previousEventCount);
	expect(createHash('sha256').update(JSON.stringify(prior)).digest('hex')).toBe(previousEventsSha256);

	const append = events.slice(previousEventCount, previousEventCount + addedEvents);
	const expected = rows.flatMap(row => row.after.evidence.slice(row.before.evidence.length)
		.map(evidence => [row.id, evidence]));
	expect(expected).toHaveLength(addedEvents);
	expect(append).toHaveLength(addedEvents);
	expect(new Map(append.map(event => [event.evidenceId, [event.productId, event.snapshot]])))
		.toEqual(new Map(expected.map(([id, evidence]) => [evidence.id, [id, evidence]])));
});

it.each(rows.filter(row => row.kind === 'tools'))('keeps unqualified consumption out of both verdicts for $id', row => {
	const tool = toolProfileSchema.parse(product(row.kind, row.id));
	const runtime = runtimePair(sampleCompressor, tool);
	const verdict = evaluateNative(sampleCompressor, tool);
	expect(evaluateRuntime(runtime.compressors[0], runtime.tools[0])).toEqual(verdict);
	expect(verdict.verdict).toBe('insufficient_data');
	expect(verdict.requiredFadLpm).toBeUndefined();
	if (row.mode === 'remove-qualified-regime') {
		expect(runtime.tools[0].airflowBasis).toBe('unqualified');
	} else {
		expect(tool.demandModel).toBe('variable-volume');
		expect(runtime.tools[0].airflowLpm).toBeUndefined();
	}
});

it.each(rows.filter(row => row.kind === 'compressors'))('keeps compressor data consistent between both engines for $id', row => {
	const compressor = compressorSchema.parse(product(row.kind, row.id));
	const runtime = runtimePair(compressor, sampleTool).compressors[0];
	for (const pressure of [compressor.maxPressureBar, ...compressor.fadCurve.map(point => point.pressureBar)]) {
		expect(resolveRuntimeFad(runtime, pressure)).toEqual(resolveNativeFad(compressor, pressure));
	}
	if (['remove-cycle', 'drop-fad-and-cycle'].includes(row.mode)) {
		expect(compressor.dutyCycle).toBeUndefined();
		expect(runtime.dutyCycle).toBeUndefined();
	}
	if (['drop-fad', 'drop-fad-and-cycle'].includes(row.mode)) expect(runtime.fadCurve).toEqual([]);
	if (row.id === 'dalgakiran-inversys-plus-pm-37') expect(runtime.fadCurve).toEqual([{ pressureBar: 13, litersPerMinute: 4540 }]);
	if (row.id === 'dalgakiran-inversys-plus-pm-45') expect(runtime.fadCurve).toEqual([{ pressureBar: 10, litersPerMinute: 7220 }]);
	if (row.id === 'mattei-ercs-2') expect(compressor.powerKw).toBe(2.2);
	if (row.id === 'fs-curtis-eco-pure-vsd-132w') expect(runtime.fadCurve).toEqual([{ pressureBar: 6.895, litersPerMinute: 22823.376 }]);
	if (row.id === 'fs-curtis-eco-pure-vsd-160a') expect(runtime.fadCurve).toEqual([{ pressureBar: 6.895, litersPerMinute: 26665.972 }]);
	if (row.id === 'kaeser-aircenter-3-secheur-et-cuve-integres-8-bar') expect(runtime.fadCurve).toEqual([{ pressureBar: 7.5, litersPerMinute: 340 }]);
	if (row.id === 'kaeser-aircenter-3-secheur-et-cuve-integres-11-bar') expect(runtime.fadCurve).toEqual([{ pressureBar: 10, litersPerMinute: 260 }]);
});

it('keeps the corrected dimensions and consumption in their original units', () => {
	const gison = product('tools', 'ponceuse-orbitale-gison-gp-os30');
	const puma = product('tools', 'meuleuse-puma-at-7439');
	const specifications = (item) => Object.fromEntries(item.specifications.map(({ label, value }) => [label, value]));
	expect(specifications(gison)).toMatchObject({
		'Masse nette': '1,15 kg',
		'Encombrement': '80 × 80 × 75 mm',
		'Consommation documentaire hors calcul': '0,45 m³/min',
	});
	expect(specifications(gison)).not.toHaveProperty('Diamètre de flexible publié');
	expect(specifications(puma)).toMatchObject({
		'Vitesse à vide': '20 000 tr/min',
		'Pince': '1/4 pouce',
		'Longueur': '220 mm',
		'Masse nette': '0,84 kg',
	});
});
