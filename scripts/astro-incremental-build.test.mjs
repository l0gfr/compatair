import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { promisify } from 'node:util';
import { expect, it } from 'vitest';

const run = promisify(execFile);
const astro = dirname(createRequire(import.meta.url).resolve('astro/package.json'));

const fixtureConfig = `import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const generatedCss = fileURLToPath(new URL('./src/generated.css', import.meta.url));
const cssInput = new URL('./src/fixture.css', import.meta.url);
const cssPostByOutput = new Map();

// The stylesheet contents change after the prerender dependency graph sees the placeholder.
const lateStyles = {
	name: 'test:late-styles',
	configResolved(config) {
		cssPostByOutput.set(resolve(config.root, config.build.outDir),
			config.plugins.find((plugin) => plugin.name === 'vite:css-post'));
	},
	resolveId(id) {
		if (id === 'virtual:fixture.css') return generatedCss;
	},
	load(id) {
		if (id === generatedCss) return 'h1 {}';
	},
	async renderChunk(_, chunk, output) {
		if (!(generatedCss in chunk.modules)) return;
		const { transform } = cssPostByOutput.get(output.dir);
		const handle = typeof transform === 'function' ? transform : transform.handler;
		await handle.call(this, readFileSync(cssInput, 'utf8'), generatedCss);
	},
};

export default {
	output: 'static',
	experimental: { incrementalBuild: true },
	build: { assets: '_assets', inlineStylesheets: 'never' },
	integrations: [{
		name: 'test:page-script',
		hooks: {
			'astro:config:setup': ({ injectScript }) => injectScript('page', "import '/src/fixture.js';"),
		},
	}],
	vite: { plugins: [lateStyles], build: { assetsInlineLimit: 0 } },
};`;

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

it.each([
	['stylesheet', 'src/fixture.css', 'h1 { color: blue }'],
	['script', 'src/fixture.js', 'document.documentElement.dataset.probe = "second";'],
])('keeps every generated HTML asset reference valid after changing the %s', async (asset, input, content) => {
	const root = await mkdtemp(join(tmpdir(), 'compatair-incremental-build-'));
	try {
		const pages = join(root, 'src/pages');
		const css = join(root, 'src/fixture.css');
		const js = join(root, 'src/fixture.js');
		await mkdir(join(pages, 'retained'), { recursive: true });
		await mkdir(join(root, 'node_modules'));
		await symlink(astro, join(root, 'node_modules/astro'), 'dir');
		await writeFile(join(root, 'package.json'), '{"type":"module"}');
		await writeFile(join(root, 'astro.config.mjs'), fixtureConfig);
		await writeFile(join(pages, '[slug].astro'), [
			'---',
			'import "virtual:fixture.css";',
			'export function getStaticPaths() {',
			'  return [{ params: { slug: "update" }, cacheKey: "update" }];',
			'}',
			'---',
			'<h1>Page with assets</h1>',
		].join('\n'));
		await writeFile(join(pages, 'retained/[slug].astro'), [
			'---',
			'import "../../retained.css";',
			'export function getStaticPaths() {',
			'  return [{ params: { slug: "reference" }, cacheKey: "reference" }];',
			'}',
			'---',
			'<h1>Page retained from cache</h1>',
		].join('\n'));
		await writeFile(join(root, 'src/retained.css'), 'h1 { color: green }');
		await writeFile(css, 'h1 { color: red }');
		await writeFile(js, 'document.documentElement.dataset.probe = "first";');

		const cold = await buildAndCheckAssets(root);
		await writeFile(join(root, input), content);
		const rebuilt = await buildAndCheckAssets(root, asset === 'stylesheet');
		expect(rebuilt.updated[asset]).not.toBe(cold.updated[asset]);

		if (asset === 'stylesheet') {
			expect(rebuilt.retained).toEqual(cold.retained);
		} else {
			expect(rebuilt.retained.script).toBe(rebuilt.updated.script);
			expect(await buildAndCheckAssets(root, true)).toEqual(rebuilt);
		}
	} finally {
		await rm(root, { recursive: true, force: true });
	}
}, 85_000);
