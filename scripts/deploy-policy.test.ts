import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { parseDocument } from 'yaml';
import { productionWorkflowErrors } from './lib/production-workflow-policy.mjs';

const deploy = readFileSync(new URL('./deploy-remote.sh', import.meta.url), 'utf8');
const rollback = readFileSync(new URL('./rollback-remote.sh', import.meta.url), 'utf8');
const workflow = readFileSync(new URL('../.github/workflows/deploy-production.yml', import.meta.url), 'utf8');
const monitorWorkflow = readFileSync(new URL('../.github/workflows/monitor.yml', import.meta.url), 'utf8');
const snapshotWorkflow = readFileSync(new URL('../.github/workflows/sync-data.yml', import.meta.url), 'utf8');
const securityWorkflow = readFileSync(new URL('../.github/workflows/security.yml', import.meta.url), 'utf8');
const apache = readFileSync(new URL('../deploy/apache/compatair.fr.conf.example', import.meta.url), 'utf8');
const releaseRoute = readFileSync(new URL('../src/pages/data/release.json.ts', import.meta.url), 'utf8');
const liveSmoke = readFileSync(new URL('./smoke-live-http.mjs', import.meta.url), 'utf8');

describe('release boundary policy', () => {
	it('checks the same public page markers against generated HTML before activation', () => {
		const audit = readFileSync(new URL('./audit-dist.mjs', import.meta.url), 'utf8');
		expect(liveSmoke).toContain('for (const [label, pathname, marker] of httpSmokeMarkers)');
		expect(liveSmoke).toContain('verifyHttpSmokeMarker(body, needle)');
		expect(audit).toContain("import { verifyStaticSmokePages } from './lib/live-seo-verification.mjs'");
		expect(audit).toContain("await verifyStaticSmokePages(pathname => readFile(join(root, pathname, 'index.html'), 'utf8'))");
	});
	it('centralizes all seven source gates and preserves the complete manual and production validations', () => {
		const scripts = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).scripts;
		const sourceGates = ['catalog:check', 'audit:editorial', 'audit:page-value', 'contracts:check', 'benchmark:mcp-manifest', 'check', 'test'];
		expect(scripts['validate:source']).toBe(sourceGates.map(gate => `pnpm ${gate}`).join(' && '));
		expect(scripts.validate).toBe('pnpm validate:source && pnpm build');
		expect(scripts['validate:full']).toBe('pnpm validate && pnpm data:validate && pnpm benchmark:mcp-startup && pnpm benchmark:publication-signatures');
		expect(scripts['validate:main']).toBe('pnpm lint:source && pnpm validate:full && pnpm audit:dist && pnpm archive:verify && pnpm lighthouse');
		expect(scripts['archive:verify']).toBe('bash scripts/verify-source-archive.sh');
		expect(scripts['lighthouse:production']).toBe('lhci autorun');
		const lighthouse = JSON.parse(readFileSync(new URL('../lighthouserc.json', import.meta.url), 'utf8')).ci;
		expect(lighthouse.collect.numberOfRuns).toBe(3);
		expect(lighthouse.collect.url).toHaveLength(5);
		expect(lighthouse.assert.aggregationMethod).toBe('median');
	});
	it('gates parallel CI jobs on a common preflight and preserves every validation gate without PR cache writes', () => {
		const ci = parseDocument(readFileSync(new URL('../.github/workflows/ci.yml', import.meta.url), 'utf8')).toJS();
		expect(ci.permissions).toEqual({ contents: 'read' });
		expect(ci.jobs.validate.needs).toEqual(['source-tests', 'build']);
		expect(ci.jobs.validate.if).toBeUndefined();
		expect(ci.jobs.preflight['timeout-minutes']).toBe(10);
		expect(ci.jobs.preflight.if).toBeUndefined();
		for (const name of ['source-tests', 'build']) {
			expect(ci.jobs[name].needs).toBe('preflight');
			expect(ci.jobs[name].if).toBeUndefined();
		}
		expect(ci.jobs['source-tests']['timeout-minutes']).toBe(15);
		expect(ci.jobs.build['timeout-minutes']).toBe(35);
		expect(ci.jobs.validate['timeout-minutes']).toBe(1);
		for (const [name, job] of Object.entries(ci.jobs) as [string, { 'timeout-minutes': number; 'continue-on-error'?: boolean; steps: Record<string, unknown>[] }][]) {
			expect(job['timeout-minutes'], name).toBeGreaterThan(0);
			expect(job['timeout-minutes'], name).toBeLessThanOrEqual(name === 'build' ? 35 : 25);
			expect(job['continue-on-error'], name).toBeUndefined();
			for (const step of job.steps) {
				expect(step['continue-on-error']).toBeUndefined();
				expect(String(step.uses ?? '')).not.toMatch(/^actions\/cache(?:\/save)?@/);
			}
		}
		const commands = (job: { steps: { run?: string }[] }) => job.steps.map((step) => step.run ?? '').join('\n');
		const preflight = commands(ci.jobs.preflight);
		expect(preflight).toContain('pnpm security:audit');
		expect(preflight).toContain('pnpm lint:source');
		expect(preflight.indexOf('pnpm install --frozen-lockfile')).toBeLessThan(preflight.indexOf('pnpm security:audit'));
		expect(preflight.indexOf('pnpm security:audit')).toBeLessThan(preflight.indexOf('pnpm lint:source'));
		expect(preflight).not.toMatch(/pnpm (?:build|validate(?::|\s|$)|check(?:\s|$)|test(?:\s|$))/);
		const audit = ci.jobs.preflight.steps.find((step: { run?: string }) => step.run === 'pnpm security:audit');
		expect(audit.env.GITHUB_TOKEN).toBe('${{ github.token }}');
		expect(audit.if).toBeUndefined();
		for (const name of ['source-tests', 'build']) {
			const jobCommands = commands(ci.jobs[name]);
			expect(jobCommands).toContain('pnpm security:supply-chain');
			expect(jobCommands.indexOf('pnpm install --frozen-lockfile')).toBeLessThan(jobCommands.indexOf('pnpm security:supply-chain'));
			expect(jobCommands.indexOf('pnpm security:supply-chain')).toBeLessThan(jobCommands.indexOf(name === 'build' ? 'pnpm build' : 'pnpm validate:source'));
			expect(jobCommands).not.toContain('pnpm security:audit');
			expect(jobCommands).not.toContain('pnpm lint:source');
		}
		const sourceGate = ci.jobs['source-tests'].steps.filter((step: { run?: string }) => step.run === 'pnpm validate:source');
		expect(sourceGate).toHaveLength(1);
		expect(sourceGate[0].if).toBeUndefined();
		for (const gate of ['build', 'data:validate', 'benchmark:mcp-startup', 'benchmark:publication-signatures', 'lighthouse', 'lighthouse:summary']) expect(commands(ci.jobs.build)).toContain(`pnpm ${gate}`);
		expect(commands(ci.jobs.build)).toContain('node scripts/audit-dist.mjs');
		expect(commands(ci.jobs.build)).toContain('node scripts/assert-evidence-history-extension.mjs');
		expect(commands(ci.jobs.build)).toContain('node scripts/assert-observatory-history-extension.mjs');
		const preview = ci.jobs.build.steps.find((step: { name: string }) => step.name === 'Upload requested site preview');
		expect(preview.if).toBe("github.event_name == 'workflow_dispatch' && inputs.upload_preview");
	});
	it('keeps every production gate blocking on the exact main revision before activation', () => {
		const config = parseDocument(workflow).toJS();
		expect(productionWorkflowErrors(config)).toEqual([]);
		expect(config.jobs.deploy.needs).toEqual(['preflight', 'source-tests', 'source-archive', 'validate']);
		expect(workflow).toContain('COMPATAIR_EXPECTED_RELEASE_SHA: ${{ github.sha }}');
		const build = config.jobs.validate.steps.find((step: { run?: string }) => step.run?.startsWith('pnpm build &&'));
		expect(build.env.COMPATAIR_RELEASE_SHA).toBe('${{ github.sha }}');
	});
	it('audits dependencies before parallel jobs and checks each runner installation', () => {
		const config = parseDocument(workflow).toJS();
		const steps = config.jobs.preflight.steps as { run?: string; env?: Record<string, string> }[];
		const auditIndices = steps.flatMap((step, index) => step.run === 'pnpm security:audit' ? [index] : []);
		expect(auditIndices).toHaveLength(1);
		const auditIndex = auditIndices[0];
		expect(steps[auditIndex].env?.GITHUB_TOKEN).toBe('${{ github.token }}');
		expect(steps.findIndex(step => step.run === 'pnpm install --frozen-lockfile')).toBeLessThan(auditIndex);
		expect(steps.findIndex(step => step.run === 'pnpm lint:source')).toBeGreaterThan(auditIndex);
		for (const name of ['source-tests', 'source-archive', 'validate', 'deploy']) {
			const job = config.jobs[name];
			expect([job.needs].flat(), name).toContain('preflight');
			const runnerSteps = job.steps as { run?: string }[];
			const installed = runnerSteps.findIndex(step => step.run === 'pnpm install --frozen-lockfile');
			const policy = runnerSteps.findIndex(step => step.run === 'pnpm security:supply-chain');
			expect(installed, name).toBeGreaterThanOrEqual(0);
			expect(policy, name).toBeGreaterThan(installed);
		}
	});
	it.each([
		{ smoke: 1, seo: 0, status: 42, calls: ['smoke-live-http.mjs'] },
		{ smoke: 0, seo: 1, status: 42, calls: ['smoke-live-http.mjs', 'verify-live-seo.mjs'] },
		{ smoke: 0, seo: 0, status: 0, calls: ['smoke-live-http.mjs', 'verify-live-seo.mjs'] },
	])('propagates public smoke $smoke / SEO $seo inside the activation conditional', ({ smoke, seo, status, calls }) => {
		const start = deploy.indexOf('run_public_smoke() {');
		const fn = deploy.slice(start, deploy.indexOf('\n}\n', start) + 2)
			.replace('local node_binary=/opt/compatair/node/bin/node', 'local node_binary="$TEST_NODE_BINARY"');
		const root = mkdtempSync(join(tmpdir(), 'compatair-smoke-guard-'));
		try {
			mkdirSync(join(root, 'scripts/lib'), { recursive: true });
			for (const path of ['smoke-live-http.mjs', 'verify-live-seo.mjs', 'lib/live-seo-verification.mjs', 'lib/markup-text.mjs']) writeFileSync(join(root, 'scripts', path), '');
			const node = join(root, 'node');
			writeFileSync(node, '#!/bin/sh\nname=${1##*/}\nprintf "%s\\n" "$name" >> "$TEST_CALLS"\ncase "$name" in smoke-live-http.mjs) exit "$TEST_SMOKE_STATUS";; *) exit "$TEST_SEO_STATUS";; esac\n', { mode: 0o755 });
			const result = spawnSync('/bin/bash', ['-c', `set -Eeuo pipefail\n${fn}\nsystemctl() { return 1; }\nmcp_service=test\nscript_dir="$TEST_ROOT"\nif ! run_public_smoke test "$TEST_ROOT"; then exit 42; fi\n`], {
				encoding: 'utf8', timeout: 10_000,
				env: { TEST_ROOT: root, TEST_NODE_BINARY: node, TEST_CALLS: join(root, 'calls'), TEST_SMOKE_STATUS: String(smoke), TEST_SEO_STATUS: String(seo) },
			});
			expect(result.status, result.stderr).toBe(status);
			expect(readFileSync(join(root, 'calls'), 'utf8').trim().split('\n')).toEqual(calls);
		} finally { rmSync(root, { recursive: true, force: true }); }
	});
	it('loads the public smoke from the extracted admin archive without the source checkout', () => {
		const packaging = parseDocument(workflow).toJS().jobs.validate.steps.find((step: { name: string }) => step.name === 'Package immutable release').run as string;
		const command = packaging.slice(packaging.indexOf('tar -czf "compatair-admin-'));
		const lines = command.split('\n');
		expect(lines[0]).toBe('tar -czf "compatair-admin-${GITHUB_SHA}.tar.gz" \\');
		const entries: string[] = [];
		for (const line of lines.slice(1)) {
			const entry = line.trim().replace(/\s*\\$/, '');
			expect(entry).toMatch(/^[a-zA-Z0-9_./-]+$/);
			expect(entry.split('/')).not.toContain('..');
			entries.push(entry);
			if (!line.trim().endsWith('\\')) break;
		}
		const root = mkdtempSync(join(tmpdir(), 'compatair-admin-archive-'));
		try {
			const archive = join(root, 'admin.tar.gz');
			const extracted = join(root, 'extracted');
			mkdirSync(extracted);
			expect(spawnSync('tar', ['-czf', archive, ...entries], { cwd: fileURLToPath(new URL('../', import.meta.url)) }).status).toBe(0);
			expect(spawnSync('tar', ['-xzf', archive, '-C', extracted]).status).toBe(0);
			// Invalid release identity stops before any fetch, after module loading.
			const result = spawnSync(process.execPath, [join(extracted, 'scripts/smoke-live-http.mjs')], {
				cwd: extracted, env: { COMPATAIR_EXPECTED_RELEASE_SHA: 'invalid' }, encoding: 'utf8', timeout: 10_000,
			});
			expect(result.status).toBe(1);
			expect(result.stderr).toContain('COMPATAIR_EXPECTED_RELEASE_SHA doit contenir un SHA Git complet');
			expect(result.stderr).not.toContain('ERR_MODULE_NOT_FOUND');
		} finally { rmSync(root, { recursive: true, force: true }); }
	});
	it('compresses the growing catalog within the bounded release storage ceiling', () => {
		expect(workflow).toContain('node scripts/production-archive-order.mjs dist > production-archive-files.list');
		expect(workflow).toContain('tar -C dist --null --no-recursion -T "$PWD/production-archive-files.list" -cf - | xz -T1 -9 --lzma2=preset=9,dict=256MiB --memlimit-compress=5GiB --no-adjust > "compatair-${GITHUB_SHA}.tar.xz"');
		expect(workflow).toContain('xz --test "compatair-${GITHUB_SHA}.tar.xz"');
		expect(workflow).toContain('release_bytes > 201326592');
		expect(workflow).toContain('compression-level: 0');
		expect(deploy).toContain('*.tar.xz) command -v xz');
		expect(deploy).toContain('*.tar.gz)');
		expect(deploy).toContain('archive_entries=$(tar -tf "$archive")');
		expect(deploy).toContain('tar -xf "$archive" -C "$incoming" --no-same-owner --no-same-permissions');
		expect(deploy).toContain('Release archive contains a link or special file');
	});

	it('isolates storage deletion from build and deployment credentials', () => {
		const config = parseDocument(workflow).toJS();
		expect(config.permissions).toEqual({ contents: 'read' });
		expect(config.jobs.storage.needs).toBe('deploy');
		expect(config.jobs.storage.if).toBe("github.ref == 'refs/heads/main'");
		expect(config.jobs.storage.permissions).toEqual({ contents: 'read', actions: 'write' });
		expect(JSON.stringify(config.jobs.storage)).not.toContain('secrets.');
		const uploadSteps = [...config.jobs.validate.steps, ...config.jobs.deploy.steps].filter((step: { uses?: string }) => step.uses?.startsWith('actions/upload-artifact@'));
		for (const step of uploadSteps) {
			expect(step.with['retention-days']).toBeLessThanOrEqual(step.with.name.startsWith('compatair-invariants-') ? 90 : 7);
			if (step.with.path === '.lighthouseci/reports/') expect(step.if).toContain('failure()');
		}
	});

	it('limits the requested automatic monitoring to availability and source health', () => {
		for (const scheduledWorkflow of [snapshotWorkflow, securityWorkflow]) {
			expect(scheduledWorkflow).not.toMatch(/^\s+schedule:/m);
		}
		expect(monitorWorkflow).toContain("cron: '23 5 * * *'");
		expect(monitorWorkflow).toContain('workflow_dispatch:');
		expect(snapshotWorkflow).toContain('workflow_dispatch:');
		expect(securityWorkflow).toContain('workflow_dispatch:');
	});

	it('guards source history before merging and always retains completed source reports', () => {
		const ci = readFileSync(new URL('../.github/workflows/ci.yml', import.meta.url), 'utf8');
		const health = readFileSync(new URL('../.github/workflows/source-health.yml', import.meta.url), 'utf8');
		expect(ci).toContain('PR_BASE_SHA: ${{ github.event.pull_request.base.sha }}');
		expect(ci).toContain('node scripts/assert-evidence-history-extension.mjs /tmp/evidence-baseline.json');
		expect(ci).toContain('node scripts/assert-observatory-history-extension.mjs /tmp/observatory-baseline.json');
		expect(health).toContain("cron: '17 6 * * 1'");
		expect(health).toContain('contents: read');
		expect(parseDocument(health).toJS().on.push.paths).toContain('docs/editorial/**');
		const report = parseDocument(health).toJS().jobs.sources.steps.find((step: { name: string }) => step.name === 'Save source audit evidence');
		expect(report.if).toContain("!cancelled() && (steps.source_check.outcome == 'success' || hashFiles('source-health-report.json') != '')");
		expect(report.with).toMatchObject({ path: 'source-health-report.json', 'if-no-files-found': 'error', 'retention-days': 30 });
		expect(health).not.toContain('secrets.');
	});

	it('audits exact versioned sources without calculating or rendering all product pages', () => {
		const health = parseDocument(readFileSync(new URL('../.github/workflows/source-health.yml', import.meta.url), 'utf8')).toJS();
		const job = health.jobs.sources;
		expect(job.if).toBe("github.ref == 'refs/heads/main'");
		expect(job['timeout-minutes']).toBeGreaterThanOrEqual(65);
		expect(job['timeout-minutes']).toBeLessThanOrEqual(75);
		expect(health.permissions).toEqual({ contents: 'read' });
		const setup = job.steps.find((step: { name: string }) => step.name === 'Set up Node.js');
		expect(setup.id).toBe('node');
		expect(job.steps.some((step: { uses?: string }) => step.uses?.startsWith('actions/cache/restore@'))).toBe(false);
		expect(job.steps.some((step: { uses?: string }) => step.uses?.startsWith('actions/cache/save@'))).toBe(false);
		for (const command of ['pnpm catalog:check', 'pnpm audit:editorial', 'pnpm test', 'pnpm sources:check --monitor']) {
			const step = job.steps.find((candidate: { run?: string }) => candidate.run?.split('\n').map(line => line.trim()).includes(command));
			expect(step).toBeDefined();
			expect(step.if).toBeUndefined();
		}
		expect(job.steps.some((step: { run?: string }) => step.run?.includes('pnpm build'))).toBe(false);
		const checker = readFileSync(new URL('./check-source-links.mjs', import.meta.url), 'utf8');
		expect(checker).toContain('collectVersionedSourceInventory');
		expect(checker).not.toContain('dist/');
		const diagnostic = job.steps.find((step: { name: string }) => step.name === 'Check external sources and purchase links');
		expect(diagnostic.id).toBe('source_check');
		expect(diagnostic.env.SOURCE_CHECK_URL).toBe('${{ inputs.source_url }}');
		expect(diagnostic.run).toContain('pnpm sources:check --url "$SOURCE_CHECK_URL"');
		expect(diagnostic.run).not.toContain('${{');
		expect(health.on.workflow_dispatch.inputs.source_url).toMatchObject({ type: 'string', required: false, default: '' });
	});

	it('pins deployment and rollback to the dedicated CompatAir root', () => {
		for (const source of [deploy, rollback, workflow]) expect(source).toContain('/var/www/html/compatair');
		expect(deploy).not.toContain('^/var/www/html/[A-Za-z0-9._/-]+$');
		expect(rollback).not.toContain('^/var/www/html/[A-Za-z0-9._/-]+$');
	});

	it('restarts and verifies the MCP service after a rollback', () => {
		expect(rollback).toContain('systemctl restart compatair-mcp.service');
		expect(rollback).toContain('http://127.0.0.1:8787/health');
		expect(rollback).toContain('restore_previous_release');
		expect(rollback).toContain('if ! restart_mcp_and_wait');
		expect(rollback).toContain('if ! restore_previous_release');
		expect(rollback.indexOf('if ! restart_mcp_and_wait')).toBeLessThan(
			rollback.lastIndexOf(`printf '%s\\n' "$release_id" > "$deployed_sha"`),
		);
	});

	it('restores the previous release when the candidate MCP is unhealthy', () => {
		expect(deploy).toContain('restore_previous_release');
		expect(deploy).toContain('previous_release_id');
		expect(deploy).toContain('trap rollback_after_failed_activation EXIT');
		expect(deploy).toContain('activation_pending=true');
		expect(deploy).toContain('if ! restart_mcp_and_wait');
		expect(deploy).toContain('if ! restore_previous_release');
		expect(deploy.indexOf('if ! restart_mcp_and_wait')).toBeLessThan(
			deploy.lastIndexOf(`printf '%s\\n' "$release_id" > "$deployed_sha"`),
		);
	});

	it('converges Apache before activation and rolls back a failed public smoke', () => {
		const convergence = 'sudo -n /usr/local/sbin/compatair-converge-mcp-config';
		const switchMarker = 'ln -sfn "$release" "$current.next"';
		const publicSmoke = 'if ! run_public_smoke';
		const commitMarker = 'activation_pending=false';
		expect(deploy).toContain(convergence);
		expect(deploy.indexOf(convergence)).toBeLessThan(deploy.indexOf(switchMarker));
		expect(deploy).toContain('${COMPATAIR_DEPLOY_FAILPOINT:-} == public-smoke');
		expect(deploy.indexOf(publicSmoke, deploy.indexOf(switchMarker))).toBeLessThan(deploy.lastIndexOf(commitMarker));
		expect(deploy.indexOf('"$node_binary" "$seo_script"')).toBeLessThan(deploy.lastIndexOf(commitMarker));
		expect(deploy.indexOf('/bin/systemctl restart compatair-weekly-insights.timer')).toBeLessThan(deploy.lastIndexOf(commitMarker));
	});

	it('reserves failure injection for the isolated staging root', () => {
		expect(deploy).toContain('/var/www/html/compatair-staging');
		expect(deploy).toContain('COMPATAIR_STAGING_DRILL');
		expect(deploy).toContain('compatair-mcp-staging.service');
		expect(deploy).toContain('COMPATAIR_DEPLOY_FAILPOINT');
		expect(deploy).toContain('Invalid or production failpoint');
	});

	it('publishes and verifies the exact GitHub release SHA', () => {
		expect(workflow).toContain('COMPATAIR_RELEASE_SHA: ${{ github.sha }}');
		expect(workflow).toContain('COMPATAIR_EXPECTED_RELEASE_SHA: ${{ github.sha }}');
		expect(workflow).toContain('node scripts/smoke-live-http.mjs');
		expect(workflow).toContain('node scripts/verify-live-seo.mjs');
		expect(workflow).toContain('dist/data/release.json');
		expect(releaseRoute).toContain("'Cache-Control': 'no-store'");
		expect(apache).toContain('<LocationMatch "^/data/release\\.json$">');
		expect(apache).toContain('Header always set Cache-Control "no-store"');
		expect(apache).toContain('<Location "/api/v1/compatibility/receipts/verify">');
		expect(apache).toContain('LimitRequestBody 65536');
		expect(apache).toContain('ctl:ruleRemoveTargetById=930120;ARGS_NAMES:params.arguments.meta.ucp-agent.profile');
		expect(apache).toContain('ctl:ruleRemoveTargetById=931130;ARGS:params.arguments.meta.ucp-agent.profile');
		expect(deploy).toContain('scripts/smoke-live-http.mjs');
		expect(deploy).toContain('scripts/lib/markup-text.mjs');
		expect(workflow).toContain('install -m 644 server/*.mjs dist/_server/');
		expect(workflow).toMatch(/scripts\/lib\/live-seo-verification\.mjs \\\n\s+scripts\/lib\/markup-text\.mjs/);
	});

	it('redirects legacy sitemap aliases to the generated sitemap index', () => {
		const redirect = 'RewriteRule ^/(?:sitemap\\.xml|sitemap_index\\.xml)$ https://compatair.fr/sitemap-index.xml [R=301,L,NE]';
		expect(apache.split(redirect).length - 1).toBe(2);
		expect(liveSmoke).toContain("for (const alias of ['/sitemap.xml', '/sitemap_index.xml'])");
		expect(liveSmoke).toContain("'https://compatair.fr/sitemap-index.xml'");
	});

	it('proves the homepage video contract before accepting a release', () => {
		expect(liveSmoke).toContain('<video data-home-video controls');
		expect(liveSmoke).toContain('data-home-video-launch');
		expect(liveSmoke).toContain("media-src 'self'");
		expect(liveSmoke).toContain("Range: 'bytes=0-31'");
		expect(liveSmoke).toContain('response.status === 206');
		expect(liveSmoke).toContain("body.includes('ftyp')");
	});

	it('caches only SHA-addressed immutable archive responses without changing mutable data or errors', () => {
		const section = [...apache.matchAll(/<LocationMatch "([^"]+)">([\s\S]*?)<\/LocationMatch>/g)].find((match) => match[1].includes('/data/archives/'));
		expect(section).toBeDefined();
		const pattern = new RegExp(section![1]);
		for (const file of ['verdicts.json', 'catalog.ndjson', 'catalog-dcat.jsonld', 'signatures.json']) expect(pattern.test(`/data/archives/${'a'.repeat(40)}/${file}`)).toBe(true);
		for (const path of ['/data/verdicts.json', '/data/release.json', '/data/archives/current/verdicts.json', `/data/archives/${'a'.repeat(40)}/../verdicts.json`, `/data/archives/${'a'.repeat(40)}/nested/verdicts.json`]) expect(pattern.test(path)).toBe(false);
		expect(section![2]).toContain('"expr=%{REQUEST_STATUS} == 200 || %{REQUEST_STATUS} == 206 || %{REQUEST_STATUS} == 304"');
		expect(section![2]).toContain('public, max-age=31536000, immutable');
		expect(section![2]).not.toContain('unset');
		expect(liveSmoke).toContain("{ headers: { Range: 'bytes=0-1023', 'Accept-Encoding': 'identity' }, maximumBytes: 1024 }");
	});

	it('keeps the public browser boundary closed against script injection', () => {
		const publicCsp = apache.split('\n').find((line) => line.includes('Content-Security-Policy') && line.includes('script-src-attr')) ?? '';
		expect(publicCsp).toContain("default-src 'self'");
		expect(publicCsp).toContain("script-src 'self'");
		expect(publicCsp).toContain("script-src-attr 'none'");
		expect(publicCsp).toContain("object-src 'none'");
		expect(publicCsp).toContain("base-uri 'none'");
		expect(publicCsp).toContain("frame-ancestors 'none'");
		expect(publicCsp).toContain("media-src 'self'");
		expect(publicCsp).not.toContain("media-src 'none'");
		expect(publicCsp).not.toContain("script-src 'self' 'unsafe-inline'");
	});
});
