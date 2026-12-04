import { beforeDecember3ReserveReview, cardBeforeDecember3ReserveReview } from '../../tests/fixtures/catalog-before-2026-12-03.mjs';
import { beforeReservedNovember6Followup } from './reviewed-catalog-amendments-2026-11-06-followup.mjs';
const cardsNovember3 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-11-03-reserved.json', import.meta.url))).technicalCards.map(card => [card.path, card]));
import { beforeOctober25Review } from './reviewed-catalog-test-projection.mjs';
import { parseCatalogProductSource } from './catalog-tooling.mjs';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { compressorSchema } from '../../src/domain/catalog';
import { evaluateCompatibility } from '../../server/air-compatibility.mjs';
import { buildDocumentedCompressorsOctober4 } from './documented-compressors-2026-10-04.mjs';
import { buildDocumentedCompressorsOctober4B } from './documented-compressors-2026-10-04-b.mjs';
import { buildDocumentedCompressorsOctober4C } from './documented-compressors-2026-10-04-c.mjs';
import { buildDocumentedCompressorsOctober5 } from './documented-compressors-2026-10-05.mjs';

// Reviewed before migration: snapshots, all other canonical product fields, and every image.
const cardsNovember1 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-11-01-reserved.json', import.meta.url))).technicalCards.map(card => [card.path, card]));
const batches = [
 ['2026-10-04', 114, 86, buildDocumentedCompressorsOctober4, 'dcebd1d2a771b8475d1e8d3579c04a3a2dd24e0aae5d5d3ff53a818415398208', '5a2032f64d210ec198aee88b3ab89ec3e017c9dc911339d7101816d12b4809f7', '8508ffc405fcd6df22698bf4579a3a41686d10598a4579a4c24a1be725f99a7f'],
 ['2026-10-04-b', 284, 136, buildDocumentedCompressorsOctober4B, '3824c0956078f5cdb15ae77526a76c421b46d71bd36fa4c6fd7a37cb03fe8594', '8d69acef56117133e35ed568e672f5c8731b00a78e9113202d998e4c597f4d18', '6c07a9b76244b314f3b7b2054d951b65836dd1772d392a3be1e78a100ef27b0d'],
 ['2026-10-04-c', 338, 82, buildDocumentedCompressorsOctober4C, 'bcb9562f5f0197ef7b8f5941ddce018650198c5bcd8d38a8f40d013a652088c3', 'd6a8651c1b324fdeefb8f4db690b0efb8a4976cc2e9d746da27f5b55e96cdbc8', 'dcb2f42b894cef7debd4ff11a4a8b4b40c53a5ddfbb76156a930e96aa99e32e4'],
 ['2026-10-05', 205, 95, buildDocumentedCompressorsOctober5, 'b2da6a45e2087e13ef6b175ac87d92406117bb66c74e051106648a1708539db0', '07b339923ed46ed2dc235d7733dc23148d5adf8f019f732e42e97d4df6b31fa3', '245feea2c8e272ce972cdcd573525180dee262c78a3fa25bf235e1f833fe8b2a'],
];
const digest = value => createHash('sha256').update(value).digest('hex');
const stable = value => Array.isArray(value) ? value.map(stable) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, stable(v)])) : value;
// Preserve the original migration digest; dated factual corrections are verified
// against their exact current values before projecting only those fields back.
const amendments = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-10-17.json', import.meta.url), 'utf8')).rows.map(row => [row.id, row]));
const beforeOctober17 = value => {
 const product = structuredClone(value), amendment = amendments.get(product.id);
 if (!amendment) return product;
 for (const field of amendment.fields) {
  expect(Object.hasOwn(product, field), `${product.id}:${field}`).toBe(Object.hasOwn(amendment.after, field));
  if (Object.hasOwn(product, field)) expect(product[field], `${product.id}:${field}`).toEqual(amendment.after[field]);
  if (Object.hasOwn(amendment.before, field)) product[field] = structuredClone(amendment.before[field]);
  else delete product[field];
 }
 return product;
};
const amendments18 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-10-18.json', import.meta.url), 'utf8')).rows.map(row => [row.id, row]));
const beforeOctober18 = value => {
 const product = structuredClone(value), amendment = amendments18.get(product.id);
 if (!amendment) return product;
 for (const field of amendment.fields) {
  expect(Object.hasOwn(product, field), `${product.id}:${field}`).toBe(Object.hasOwn(amendment.after, field));
  if (Object.hasOwn(product, field)) expect(product[field], `${product.id}:${field}`).toEqual(amendment.after[field]);
  if (Object.hasOwn(amendment.before, field)) product[field] = structuredClone(amendment.before[field]);
  else delete product[field];
 }
 return product;
};
const amendments19 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-10-19.json', import.meta.url), 'utf8')).rows.map(row => [row.id, row]));
const beforeOctober19 = value => {
 const product = structuredClone(value), amendment = amendments19.get(product.id);
 if (!amendment) return product;
 for (const field of amendment.fields) {
  expect(Object.hasOwn(product, field), `${product.id}:${field}`).toBe(Object.hasOwn(amendment.after, field));
  if (Object.hasOwn(product, field)) expect(product[field], `${product.id}:${field}`).toEqual(amendment.after[field]);
  if (Object.hasOwn(amendment.before, field)) product[field] = structuredClone(amendment.before[field]);
  else delete product[field];
 }
 return product;
};
const amendments20 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-10-20.json', import.meta.url), 'utf8')).rows.map(row => [row.id, row]));
const beforeOctober20 = value => {
 const product = structuredClone(value), amendment = amendments20.get(product.id);
 if (!amendment) return product;
 for (const field of amendment.fields) {
  expect(Object.hasOwn(product, field), `${product.id}:${field}`).toBe(Object.hasOwn(amendment.after, field));
  if (Object.hasOwn(product, field)) expect(product[field], `${product.id}:${field}`).toEqual(amendment.after[field]);
  if (Object.hasOwn(amendment.before, field)) product[field] = structuredClone(amendment.before[field]);
  else delete product[field];
 }
 return product;
};
const amendments21 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-10-21.json', import.meta.url), 'utf8')).rows.map(row => [row.id, row]));
const beforeOctober21 = value => {
 const product = structuredClone(value), amendment = amendments21.get(product.id);
 if (!amendment) return product;
 for (const field of amendment.fields) {
  expect(Object.hasOwn(product, field), `${product.id}:${field}`).toBe(Object.hasOwn(amendment.after, field));
  if (Object.hasOwn(product, field)) expect(product[field], `${product.id}:${field}`).toEqual(amendment.after[field]);
  if (Object.hasOwn(amendment.before, field)) product[field] = structuredClone(amendment.before[field]);
  else delete product[field];
 }
 return product;
};
const amendments24 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-10-24.json', import.meta.url), 'utf8')).rows.map(row => [row.id, row]));
const beforeOctober24 = value => {
 const product = structuredClone(value), amendment = amendments24.get(product.id);
 if (!amendment) return product;
 for (const field of amendment.fields) {
  expect(product[field], `${product.id}:${field}`).toEqual(amendment.after[field]);
  product[field] = structuredClone(amendment.before[field]);
 }
 return product;
};
const cards19 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-10-19.json', import.meta.url), 'utf8')).technicalCards.map(card=>[card.path,card]));
const cards20 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-10-20.json', import.meta.url), 'utf8')).technicalCards.map(card=>[card.path,card]));
const cards21 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-10-21.json', import.meta.url), 'utf8')).technicalCards.map(card=>[card.path,card]));
const cards31 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-10-31-reserved.json', import.meta.url), 'utf8')).technicalCards.map(card=>[card.path,card]));
const cards25 = new Map(JSON.parse(readFileSync(new URL('../../src/data/imports/catalog-amendments-reviewed-2026-10-25.json', import.meta.url), 'utf8')).technicalCards.map(card=>[card.path,card]));
const withoutBasis = value => { const p = structuredClone(value); delete p.maxPressureBasis; delete p.fieldSources.maxPressureBasis; return p; };
const demand = pressure => ({ id: 'fixture', demandModel: 'fixed-flow', workingPressureBar: { min: pressure, typical: pressure, max: pressure }, airflowLpm: { min: 100, typical: 100, max: 100 }, confidence: 'B' });
const loadProduct = id => {
 const text = readFileSync(new URL(`../../src/data/products/compressors/${id}.ts`, import.meta.url), 'utf8');
 return compressorSchema.parse(beforeDecember3ReserveReview(parseCatalogProductSource('compressors', text)));
};

describe('documented pressure basis migration October 7', () => {
 for (const [date, selectedCount, explicitCount, build, sourceSha256, protectedSha256, imagesSha256] of batches) {
  it(`migrates only the ${selectedCount} documented ceilings from ${date}`, () => {
   const original = readFileSync(new URL(`../../src/data/imports/documented-compressors-${date}.json`, import.meta.url), 'utf8');
   expect(digest(original)).toBe(sourceSha256);
   const snapshot = JSON.parse(original), derived = build(snapshot).map(p => compressorSchema.parse(p));
   const selected = new Set(snapshot.compressors.filter(r => r.maxPressureBasis === 'selected-working-pressure-ceiling').map(r => r.id));
   expect(selected.size).toBe(selectedCount);
   expect(derived.length - selected.size).toBe(explicitCount);
   const canonical = [], images = [];
   for (const expected of derived) {
    const product = loadProduct(expected.id);
    expect(product, expected.id).toEqual(expected);
    canonical.push([product.id, withoutBasis(beforeOctober17(beforeOctober18(beforeOctober19(beforeOctober20(beforeOctober21(beforeOctober24(beforeOctober25Review(product))))))))]);
    const datedImage = beforeReservedNovember6Followup(product).image.src;
    const currentCardHashNovember3=digest(cardBeforeDecember3ReserveReview(datedImage)), cardNovember3=cardsNovember3.get(datedImage);
    if(cardNovember3)expect(currentCardHashNovember3,product.id).toBe(cardNovember3.afterSha256);
    const liveCardHash=cardNovember3?.beforeSha256??currentCardHashNovember3, cardNovember1=cardsNovember1.get(datedImage);
    if(cardNovember1)expect(liveCardHash,product.id).toBe(cardNovember1.afterSha256);
    const servedCardHash=cardNovember1?.beforeSha256??liveCardHash, card31=cards31.get(datedImage);
    if(card31)expect(servedCardHash,product.id).toBe(card31.afterSha256);
    const actualCardHash=card31?.beforeSha256??servedCardHash, card25=cards25.get(datedImage);
    if(card25)expect(actualCardHash,product.id).toBe(card25.afterSha256);
    const beforeOctober25CardHash=card25?.beforeSha256??actualCardHash, card21=cards21.get(datedImage);
    if(card21) expect(beforeOctober25CardHash).toBe(card21.afterSha256);
    const currentCardHash=card21?.beforeSha256??beforeOctober25CardHash, card20=cards20.get(datedImage);
    if(card20) expect(currentCardHash).toBe(card20.afterSha256);
    const cardHash=card20?.beforeSha256??currentCardHash, card=cards19.get(datedImage);
    if(card)expect(cardHash,product.id).toBe(card.afterSha256);
    images.push([product.id,card?.beforeSha256??cardHash]);
    if (selected.has(product.id)) {
     expect(product.maxPressureBasis, product.id).toBe('selected-working-pressure-ceiling');
     expect(product.fieldSources.maxPressureBasis.length, product.id).toBeGreaterThan(0);
     for (const id of product.fieldSources.maxPressureBasis) {
      expect(product.fieldSources.maxPressureBar, product.id).toContain(id);
      expect(product.evidence.some(e => e.id === id && e.sourceRole === 'primary'), product.id).toBe(true);
     }
     expect(evaluateCompatibility(product, demand(product.maxPressureBar + 0.001)).verdict, product.id).toBe('insufficient_data');
    } else {
     expect(product, product.id).not.toHaveProperty('maxPressureBasis');
     expect(product.fieldSources, product.id).not.toHaveProperty('maxPressureBasis');
     expect(evaluateCompatibility(product, demand(product.maxPressureBar + 0.001)).verdict, product.id).toBe('incompatible');
    }
   }
   canonical.sort(([a], [b]) => a.localeCompare(b)); images.sort(([a], [b]) => a.localeCompare(b));
   expect(digest(JSON.stringify(stable(canonical)))).toBe(protectedSha256);
   expect(digest(JSON.stringify(images))).toBe(imagesSha256);
  });
 }
});
