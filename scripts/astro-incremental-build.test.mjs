import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { promisify } from 'node:util';
import { expect, it } from 'vitest';

const run = promisify(execFile);
const astro = dirname(createRequire(import.meta.url).resolve('astro/package.json'));

async function buildAndCheckAssets(root, expectRestoredPage = false) {
	const dist = join(root, 'dist');
	await rm(dist, { recursive: true, force: true });
	const { stdout } = await run(process.execPath, [join(astro, 'bin/astro.mjs'), 'build'], {
		cwd: root,
		env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
		timeout: 25_000,
	});
	if (expectRestoredPage) expect(stdout).toMatch(/retained\/reference\/index\.html[^\n]*\(restored\)/);

	const entries = await readdir(dist, { recursive: true, withFileTypes: true });
	const files = new Set(entries.filter((entry) => entry.isFile())
		.map((entry) => relative(dist, join(entry.parentPath, entry.name))));
	const assetsByPage = new Map();
	for (const file of files) {
		if (!file.endsWith('.html')) continue;
		const html = await readFile(join(dist, file), 'utf8');
		const references = [...html.matchAll(/\s(?:href|src)="\/(_assets\/[^"?#]+\.(?:css|js))(?:[?#][^"]*)?"/g)]
			.map(([, asset]) => asset);
		for (const asset of references) expect(files.has(asset), file + ': ' + asset).toBe(true);
		assetsByPage.set(file, references);
	}

	const [updated, retained] = ['update/index.html', 'retained/reference/index.html'].map((file) => {
		const references = assetsByPage.get(file);
		expect(references, file).toBeDefined();
		const styles = references.filter((asset) => asset.endsWith('.css'));
		const scripts = references.filter((asset) => asset.endsWith('.js'));
		expect(styles, file).toHaveLength(1);
		expect(scripts, file).toHaveLength(1);
		return { stylesheet: styles[0], script: scripts[0] };
	});
	return { updated, retained };
}

it('restores a cached Astro page and keeps every CSS and JS reference valid after either source changes', async () => {
	const root = await mkdtemp(join(tmpdir(), 'compatair-incremental-build-'));
	try {
		const pages = join(root, 'src/pages');
		const css = join(root, 'src/fixture.css');
		const js = join(root, 'src/fixture.js');
		await mkdir(join(pages, 'retained'), { recursive: true });
		await mkdir(join(root, 'node_modules'));
		await symlink(astro, join(root, 'node_modules/astro'), 'dir');
		await writeFile(join(root, 'package.json'), '{"type":"module"}');
		await writeFile(join(root, 'astro.config.mjs'), [
			'export default {',
			'  output: "static",',
			'  experimental: { incrementalBuild: true },',
			'  build: { assets: "_assets", inlineStylesheets: "never" },',
			'  vite: { build: { assetsInlineLimit: 0 } },',
			'};',
		].join('\n'));
		await writeFile(join(pages, '[slug].astro'), [
			'---',
			'import "../fixture.css";',
			'export function getStaticPaths() {',
			'  return [{ params: { slug: "update" }, cacheKey: "update" }];',
			'}',
			'---',
			'<h1>Page with assets</h1>',
			'<script src="../fixture.js"></script>',
		].join('\n'));
		await writeFile(join(pages, 'retained/[slug].astro'), [
			'---',
			'import "../../retained.css";',
			'export function getStaticPaths() {',
			'  return [{ params: { slug: "reference" }, cacheKey: "reference" }];',
			'}',
			'---',
			'<h1>Page retained from cache</h1>',
			'<script src="../../retained.js"></script>',
		].join('\n'));
		await writeFile(join(root, 'src/retained.css'), 'h1 { color: green }');
		await writeFile(join(root, 'src/retained.js'), 'document.documentElement.dataset.retained = "unchanged";');
		await writeFile(css, 'h1 { color: red }');
		await writeFile(js, 'document.documentElement.dataset.probe = "first";');

		const cold = await buildAndCheckAssets(root);

		await writeFile(css, 'h1 { color: blue }');
		const afterCss = await buildAndCheckAssets(root, true);
		expect(afterCss.updated.stylesheet).not.toBe(cold.updated.stylesheet);
		expect(afterCss.retained).toEqual(cold.retained);

		await writeFile(js, 'document.documentElement.dataset.probe = "second";');
		const afterJs = await buildAndCheckAssets(root, true);
		expect(afterJs.updated.script).not.toBe(afterCss.updated.script);
		expect(afterJs.retained).toEqual(cold.retained);
	} finally {
		await rm(root, { recursive: true, force: true });
	}
}, 85_000);
