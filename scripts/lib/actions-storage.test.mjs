import { describe, expect, it } from 'vitest';
import { planActionsStorage, planCodeqlCacheCleanup } from './actions-storage.mjs';

const shas = ['a', 'b', 'c', 'd'].map((value) => value.repeat(40));

function trapCache(id, language, version, createdAt) {
	const sha = id.toString(16).padStart(40, '0');
	return {
		id, key: `codeql-trap-1-${version}-${language}-${sha}`, ref: 'refs/heads/main',
		size_in_bytes: 50 * 2 ** 20, created_at: createdAt,
	};
}

function fixture() {
	const runs = shas.map((head_sha, id) => ({ id, head_sha, head_branch: 'main', status: 'completed', conclusion: 'success', created_at: `2026-09-${26 - id}T00:00:00Z` }));
	const artifacts = runs.flatMap((run) => ['compatair-production-', 'lighthouse-production-', 'compatair-invariants-', 'source-anomalies-', 'lighthouse-summary-production-'].map((prefix) => ({
		id: `${prefix}${run.id}`, name: `${prefix}${run.head_sha}`, expired: false, created_at: run.created_at, workflow_run: { id: run.id, head_sha: run.head_sha },
	})));
	const caches = runs.map((run) => ({ id: run.id + 1, key: `codeql-overlay-base-database-1-test-javascript-2.27.1-${run.head_sha}-${run.id}-1`, ref: 'refs/heads/main', size_in_bytes: 1024, created_at: run.created_at }));
	return { artifacts, runs, caches, liveSha: shas[0], expectedSha: shas[0], previousLiveSha: shas[1], now: Date.parse('2026-09-26T12:00:00Z') };
}
function duplicateArchiveFixture() {
	const input = fixture();
	input.runs[0].id = 100;
	for (const artifact of input.artifacts) if (artifact.workflow_run.id === 0) artifact.workflow_run.id = 100;
	const older = input.artifacts.find(artifact => artifact.name === `compatair-production-${shas[0]}`);
	older.id = 1000;
	input.artifacts.push({ ...older, id: 1001, created_at: '2026-09-26T01:00:00Z', workflow_run: { ...older.workflow_run } });
	return input;
}

describe('bounded Actions storage cleanup', () => {
	it('retains the most recent protected production copy from a known successful rerun', () => {
		const input = duplicateArchiveFixture(), plan = planActionsStorage(input);
		expect(plan.deleteArtifacts.map(artifact => artifact.id)).toContain(1000);
		expect(plan.deleteArtifacts.map(artifact => artifact.id)).not.toContain(1001);
		expect(plan.deleteArtifacts.some(artifact => artifact.name.startsWith('compatair-invariants-'))).toBe(false);
	});
	it.each([{ status: 'in_progress' }, { conclusion: 'cancelled' }, { conclusion: 'failure' }, { head_branch: 'other' }])('preserves every protected copy when the run is uncertain (%s)', change => {
		const input = duplicateArchiveFixture();
		Object.assign(input.runs[0], change);
		expect(planActionsStorage(input).deleteArtifacts.some(artifact => artifact.name === `compatair-production-${shas[0]}`)).toBe(false);
	});
	it.each([
		artifact => { artifact.workflow_run.id = 999; },
		artifact => { artifact.workflow_run.head_sha = shas[1]; },
		artifact => { artifact.workflow_run.head_branch = 'other'; },
		artifact => { artifact.created_at = 'invalid'; },
		artifact => { artifact.created_at = '2026-02-30T00:00:00Z'; },
		artifact => { artifact.created_at = '2026-09-25T23:59:59Z'; },
		artifact => { artifact.created_at = '2026-09-27T00:00:00Z'; },
		artifact => { artifact.id = 0; },
		artifact => { artifact.id = 1000; },
		artifact => { artifact.id = '1001'; },
		artifact => { artifact.expired = true; },
	])('preserves the whole protected group when any archive metadata is doubtful (%#)', change => {
		const input = duplicateArchiveFixture();
		change(input.artifacts.at(-1));
		expect(planActionsStorage(input).deleteArtifacts.some(artifact => artifact.name === `compatair-production-${shas[0]}`)).toBe(false);
	});
	it('refuses an ambiguous newest timestamp or duplicated run identity', () => {
		for (const mutate of [
			input => { input.artifacts.at(-1).created_at = input.artifacts.find(artifact => artifact.id === 1000).created_at; },
			input => { input.runs[0].created_at = 'invalid'; },
			input => { input.runs.push({ ...input.runs[0] }); },
		]) {
			const input = duplicateArchiveFixture(); mutate(input);
			expect(planActionsStorage(input).deleteArtifacts.some(artifact => artifact.name === `compatair-production-${shas[0]}`)).toBe(false);
		}
	});
	it('preserves the cancelled observed rollback while deduplicating the other two protected SHAs', () => {
		const input = duplicateArchiveFixture();
		input.runs[1].conclusion = 'cancelled';
		for (const index of [1, 2]) {
			input.runs[index].id = 100 + index;
			for (const artifact of input.artifacts) if (artifact.workflow_run.id === index) artifact.workflow_run.id = 100 + index;
			const older = input.artifacts.find(artifact => artifact.name === `compatair-production-${shas[index]}`);
			older.id = 2000 + index;
			input.artifacts.push({ ...older, id: 3000 + index, created_at: `2026-09-${26 - index}T01:00:00Z`, workflow_run: { ...older.workflow_run } });
		}
		const plan = planActionsStorage(input);
		expect(plan.protectedShas).toEqual(shas.slice(0, 3));
		expect(plan.deleteArtifacts.map(artifact => artifact.id)).toEqual(expect.arrayContaining([1000, 2002]));
		expect(plan.deleteArtifacts.some(artifact => artifact.name === `compatair-production-${shas[1]}`)).toBe(false);
		expect(plan.deleteArtifacts.map(artifact => artifact.id)).not.toContain(1001);
		expect(plan.deleteArtifacts.map(artifact => artifact.id)).not.toContain(3002);
	});
	it('retains only the latest main calculation cache and leaves PR caches alone', () => {
		const input = fixture();
		input.caches.push(...[0, 1, 2].map(index => ({ id: 100 + index, key: `compatair-verdict-v1-Linux-24.19.0-${String(index).repeat(64)}`, ref: 'refs/heads/main', created_at: `2026-09-${26 - index}T01:00:00Z` })));
		input.caches.push({ ...input.caches.at(-1), id: 200, ref: 'refs/pull/42/merge' });
		expect(planActionsStorage(input).deleteCaches.map(cache => cache.id)).toEqual([2, 3, 4, 101, 102]);
	});
	it('retains only the latest disposable main page cache', () => {
		const input = fixture();
		input.caches.push(...[0, 1].map(index => ({ id: 300 + index, key: `compatair-pages-v${index === 0 ? 2 : 1}-Linux-${'a'.repeat(64)}-${String(index).repeat(40)}`, ref: 'refs/heads/main', created_at: `2026-09-${26 - index}T01:00:00Z` })));
		expect(planActionsStorage(input).deleteCaches.map(cache => cache.id)).toContain(301);
		expect(planActionsStorage(input).deleteCaches.map(cache => cache.id)).not.toContain(300);
	});
	it('retains the latest page calculation cache without deleting pull-request caches', () => {
		const input = fixture();
		input.caches.push(...[0, 1].map(index => ({ id: 400 + index, key: `compatair-page-calculations-v1-Linux-24.19.0-${shas[index]}`, ref: 'refs/heads/main', created_at: `2026-09-${26 - index}T01:00:00Z` })));
		input.caches.push({ ...input.caches.at(-1), id: 402, ref: 'refs/pull/42/merge' });
		expect(planActionsStorage(input).deleteCaches.map(cache => cache.id)).toEqual([2, 3, 4, 401]);
	});
	it('preserves production, rollback, signed invariants and source/security evidence', () => {
		const input = fixture();
		input.artifacts.push({ id: 99, name: 'sarif-artifact', workflow_run: input.runs[2] });
		input.caches.push(
			trapCache(500, 'javascript', '2.27.6', input.runs[0].created_at),
			trapCache(501, 'javascript', '2.27.6', input.runs[1].created_at),
		);
		const plan = planActionsStorage(input);
		expect(plan.protectedShas).toEqual(shas.slice(0, 2));
		expect(plan.deleteArtifacts.map((artifact) => artifact.name)).toEqual(shas.slice(2).flatMap((sha) => [`compatair-production-${sha}`, `lighthouse-production-${sha}`]));
		expect(plan.deleteCaches.map((cache) => cache.id)).toEqual([2, 3, 4, 501]);
	});
	it('refuses cleanup when the live SHA, production archive or rollback identity is unavailable', () => {
		expect(() => planActionsStorage({ ...fixture(), liveSha: shas[1] })).toThrow(/Live release/);
		const input = fixture();
		input.artifacts = input.artifacts.filter((artifact) => artifact.name !== `compatair-production-${shas[0]}`);
		expect(() => planActionsStorage(input)).toThrow(/archive missing/);
		expect(() => planActionsStorage({ ...fixture(), runs: fixture().runs.slice(0, 1) })).toThrow(/rollback/);
	});
	it('permits cleanup after natural expiry of the GitHub rollback copy', () => {
		const input = fixture();
		input.artifacts = input.artifacts.filter((artifact) => artifact.name !== `compatair-production-${shas[1]}`);
		expect(planActionsStorage(input).protectedShas).toEqual(shas.slice(0, 2));
	});
	it('preserves running, unknown, mismatched and non-main artifacts', () => {
		for (const change of [{ status: 'in_progress' }, { head_sha: 'invalid' }, { head_branch: 'other' }]) {
			const input = fixture();
			Object.assign(input.runs[2], change);
			expect(planActionsStorage(input).deleteArtifacts.some((artifact) => artifact.workflow_run.id === 2)).toBe(false);
		}
		const input = fixture();
		input.runs = input.runs.slice(0, 2);
		expect(planActionsStorage(input).deleteArtifacts).toEqual([]);
	});
	it('keeps recent failure diagnostics and unrelated caches', () => {
		const input = fixture();
		input.runs[2].conclusion = 'failure';
		input.caches.push({ id: 50, key: 'dependency-cache', ref: 'refs/heads/main', created_at: '2020-01-01' });
		input.caches.push({ ...input.caches[3], id: 51, ref: 'refs/pull/2/merge' });
		const plan = planActionsStorage(input);
		expect(plan.deleteArtifacts.some((artifact) => artifact.name === `lighthouse-production-${shas[2]}`)).toBe(false);
		expect(plan.deleteArtifacts.some((artifact) => artifact.name === `compatair-production-${shas[2]}`)).toBe(true);
		expect(plan.deleteCaches.map((cache) => cache.id)).toEqual([2, 3, 4]);
	});
	it('protects the observed previous release even when its workflow was cancelled', () => {
		const input = fixture();
		input.runs[1].conclusion = 'cancelled';
		const plan = planActionsStorage(input);
		expect(plan.protectedShas).toEqual([shas[0], shas[1], shas[2]]);
		expect(plan.deleteArtifacts.map(artifact => artifact.name)).toEqual([`compatair-production-${shas[3]}`, `lighthouse-production-${shas[3]}`]);
	});
	it('refuses cleanup without a valid distinct observed previous release', () => {
		for (const previousLiveSha of [undefined, '', 'invalid', shas[0]]) {
			expect(() => planActionsStorage({ ...fixture(), previousLiveSha })).toThrow(/Previous observed release/);
		}
	});
	it('protects an observed previous release independent of run inventory or artifact expiry', () => {
		const input = fixture();
		input.runs = input.runs.filter(run => run.head_sha !== shas[1]);
		const plan = planActionsStorage(input);
		expect(plan.protectedShas).toEqual([shas[0], shas[1], shas[2]]);
		expect(plan.deleteArtifacts.some(artifact => artifact.name.endsWith(shas[1]))).toBe(false);
	});

});


describe('bounded CodeQL overlay caches', () => {
 const now = Date.parse('2026-10-29T12:00:00Z');
 const cache = (id, language, version, size, date = '2026-10-29T08:00:00.048878Z') => ({
  id, key: `codeql-overlay-base-database-1-c801913f1ee29663-${language}-${version}-${'a'.repeat(40)}-123-1`,
  ref: 'refs/heads/main', created_at: date, size_in_bytes: size,
 });
 it('removes old CLI versions and an oversized latest JavaScript base but keeps build and small Python caches', () => {
  const rows = [cache(1, 'javascript', '2.27.2', 1267841116, '2026-10-21T18:08:13.785903Z'),
   cache(2, 'javascript', '2.27.3', 1290655384), cache(3, 'python', '2.27.3', 6424422),
   cache(4, 'python', '2.27.2', 6141910, '2026-10-21T17:53:32.037613Z'),
   {id: 5, key: 'compatair-pages-v2-Linux-'+ 'a'.repeat(64)+'-'+ 'a'.repeat(40), ref: 'refs/heads/main'}];
  expect(planCodeqlCacheCleanup(rows, now).map(row => row.id)).toEqual([2,1,4]);
 });
 it('retains the latest bounded base across versions without using an older fallback', () => {
  const old = cache(1,'javascript','2.27.2',100,'2026-10-28T08:00:00Z');
  expect(planCodeqlCacheCleanup([old,cache(2,'javascript','2.27.3',256*2**20)],now).map(row=>row.id)).toEqual([1]);
  expect(planCodeqlCacheCleanup([old,cache(2,'javascript','2.27.3',256*2**20+1)],now).map(row=>row.id)).toEqual([2,1]);
 });
 it('leaves PR, unrelated, unknown-language and unknown-format caches untouched', () => {
  const rows=[{...cache(1,'javascript','2.27.3',2**30),ref:'refs/pull/12/merge'},
   cache(2,'go','2.27.3',2**30),{...cache(3,'python','2.27.3',2**30),key:'dependency-cache'}];
  expect(planCodeqlCacheCleanup(rows,now)).toEqual([]);
 });
 it.each([
  row=>{row.id=0;},row=>{row.size_in_bytes=-1;},row=>{row.size_in_bytes=undefined;},
  row=>{row.created_at='invalid';},row=>{row.created_at='2026-02-30T00:00:00Z';},
  row=>{row.created_at='2026-10-30T00:00:00Z';},
 ])('preserves a language group with uncertain metadata (%#)',mutate=>{
  const rows=[cache(1,'javascript','2.27.2',100,'2026-10-28T08:00:00Z'),cache(2,'javascript','2.27.3',2**30)];
  mutate(rows[1]);expect(planCodeqlCacheCleanup(rows,now)).toEqual([]);
 });
 it('preserves ambiguous dates and duplicated identities',()=>{
  const row=cache(1,'javascript','2.27.3',2**30);
  expect(planCodeqlCacheCleanup([row,{...row,id:2}],now)).toEqual([]);
  expect(planCodeqlCacheCleanup([row,{...row,created_at:'2026-10-28T08:00:00Z'}],now)).toEqual([]);
 });
});

describe('CodeQL TRAP cache retention', () => {
	const now = Date.parse('2026-12-11T14:00:00Z');
	const newestDate = '2026-12-11T13:24:10.297209Z';
	const olderDate = '2026-12-10T18:04:44.151726Z';

	it('keeps the newest cache per language across CLI upgrades, including a large TRAP cache', () => {
		const oldJavaScript = trapCache(1, 'javascript', '2.27.5', olderDate);
		const latestJavaScript = { ...trapCache(2, 'javascript', '2.27.6', newestDate), size_in_bytes: 300 * 2 ** 20 };
		const oldPython = trapCache(3, 'python', '2.27.6', olderDate);
		const latestPython = trapCache(4, 'python', '2.27.6', newestDate);
		expect(planCodeqlCacheCleanup([oldJavaScript, latestPython, oldPython, latestJavaScript], now))
			.toEqual([oldJavaScript, oldPython]);
	});

	it('preserves non-main refs, unrecognized TRAP formats and other caches', () => {
		const rewritePair = (transform) => [
			transform(trapCache(1, 'javascript', '2.27.6', olderDate)),
			transform(trapCache(2, 'javascript', '2.27.6', newestDate)),
		];
		for (const transform of [
			(row) => ({ ...row, ref: 'refs/pull/42/merge' }),
			(row) => ({ ...row, key: row.key.replace('codeql-trap-1-', 'codeql-trap-2-') }),
			(row) => ({ ...row, key: row.key.replace('-javascript-', '-unknown-') }),
			(row) => ({ ...row, key: row.key.slice(0, -1) }),
			(row) => ({ ...row, key: 'dependency-cache' }),
		]) {
			expect(planCodeqlCacheCleanup(rewritePair(transform), now)).toEqual([]);
		}
	});

	it('preserves a group with conflicting IDs, invalid dates or a tie for newest', () => {
		const old = trapCache(1, 'javascript', '2.27.6', olderDate);
		const latest = trapCache(2, 'javascript', '2.27.6', newestDate);
		expect(planCodeqlCacheCleanup([old, latest, { ...old, key: 'dependency-cache' }], now)).toEqual([]);
		expect(planCodeqlCacheCleanup([old, { ...latest, created_at: 'invalid' }], now)).toEqual([]);
		expect(planCodeqlCacheCleanup([old, { ...latest, created_at: olderDate }], now)).toEqual([]);
	});
});
