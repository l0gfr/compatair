import { browserTrackingErrors } from './lib/browser-tracking-policy.mjs';
import { verifyStaticSmokePages } from './lib/live-seo-verification.mjs';
import { createHash } from 'node:crypto';
import { lstat, readdir, readFile } from 'node:fs/promises';
import { basename, join, relative, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { isDeepStrictEqual } from 'node:util';
import { readImageDimensions } from '../src/domain/image-dimensions.ts';
import { generatedTechnicalCardDimensions } from './lib/technical-card.mjs';
import { productTechnicalSvgError } from './lib/catalog-tooling.mjs';
import { catalogOptionIdentifiers, catalogSearchIdentifiers } from '../src/domain/catalog-search.ts';
import { toolUsageTaxonomy } from '../src/data/taxonomy.ts';
import { brandSlug } from '../src/domain/brand.ts';
import { FAD_COMPARISON_PAGE_SIZE, GUIDE_DIRECTORY_PAGE_SIZE, TOOL_USAGE_PAGE_SIZE } from '../src/domain/pagination.ts';
import { parseJavaScriptModuleSpecifiers } from './lib/javascript-module-graph.mjs';
import { decodeXmlEntities as decodeXml, extractH1Text } from './lib/markup-text.mjs';
import { extractHtmlImages } from './lib/html-images.mjs';
import { createIndexationPolicy, validateBaseline, validateManifest } from './lib/indexation-policy.mjs';
import { validateVerdictPublication } from '../server/verdict-publication.mjs';
import legacyArchive from '../config/legacy-verdict-archive.json' with { type: 'json' };
const archivePaths = new Set([...legacyArchive.manifest.files.map(entry => `${legacyArchive.basePath}/${entry.path.split('/').at(-1)}`), `${legacyArchive.basePath}/signatures.json`]);

const root = resolve('dist');
await verifyStaticSmokePages(pathname => readFile(join(root, pathname, 'index.html'), 'utf8'));
const auditedCatalog = JSON.parse(await readFile(join(root, 'data/catalog.json'), 'utf8'));
const referenceCount = auditedCatalog.compressors.length + auditedCatalog.tools.length;
const growthRatio = Math.max(1, referenceCount / 5_006);
const addedReferences = Math.max(0, referenceCount - 5_006);
const siteOrigin = 'https://compatair.fr';
const errors = [];
const warnings = [];
const htmlFiles = [];
const indexationBaseline = validateBaseline(JSON.parse(await readFile('config/indexation-baseline.json', 'utf8')));
const indexationManifest = validateManifest(JSON.parse(await readFile(join(root, 'data/indexation.json'), 'utf8')), indexationBaseline);
const indexationRelease = JSON.parse(await readFile(join(root, 'data/release.json'), 'utf8'));
if (indexationManifest.gitSha !== indexationRelease.gitSha) throw new Error('Historique d’indexation et release différents.');
const indexationAllows = createIndexationPolicy(indexationBaseline, indexationManifest);
const artifactPaths = new Set();
const productImageDimensionsBySource = new Map();
for (const kind of ['compressors', 'tools']) for (const product of auditedCatalog[kind]) if (product.image.src.endsWith('.svg')) {
	const svg = await readFile(join(root, product.image.src), 'utf8');
	const error = productTechnicalSvgError(product, kind, svg);
	if (error) errors.push(error);
}
const maximumDocumentTitleLength = 60;
// Google Analytics and its consent manager have been removed. Original budgets apply.
const maximumInitialPageScriptBytesGzip = 50 * 1024;
const maximumPassportInitialScriptBytesGzip = 45 * 1024;
const maximumOnDemandPageScriptBytesGzip = 57 * 1024;
// Moteur partagé, provenance et version épinglée : 60 KiB mesurés pour le
// calculateur, 58-59 pour ces trois parcours. Les données sont désormais ciblées.
const maximumCalculatorOnDemandScriptBytesGzip = 61 * 1024;
const versionedDecisionPages = new Set(['passeport/index.html', 'diagnostic-intervention/index.html', 'suivi-exploitation/index.html']);
const maximumVersionedDecisionScriptBytesGzip = 59 * 1024;
const maximumMaintenanceInitialScriptBytesGzip = 51 * 1024;
// 5 006 références : 253 Kio de données d’exécution et 129 Kio de recherche mesurés.
// Ces plafonds concernent les données ; les budgets JavaScript restent distincts.
// Export historique enrichi de la provenance par champ (253 KiB mesurés).
// Les parcours interactifs utilisent désormais des réponses bornées par API.
const maximumRuntimeCatalogBytesGzip = Math.ceil(260 * 1024 * growthRatio);
const maximumSearchIndexBytesGzip = Math.ceil(140 * 1024 * growthRatio);
const maximumIndexableInternalDestinationsBeforeWarning = 100;
const maximumIndexableInternalDestinations = 120;
const maximumStaticCompatibilityResultsBySection = new Map([
	['compresseurs', 8],
	['outils-pneumatiques', 5],
	['quel-compresseur-pour', 6],
]);
const maximumHtmlArtifactBytes = 300 * 1024 * 1024 + addedReferences * 64 * 1024;
// Linear allowance for documented products and images, never for a Cartesian matrix.
// The frozen archive is attached and verified separately on the production host.
const maximumTotalArtifactBytes = 600 * 1024 * 1024 + addedReferences * 256 * 1024;
const maximumJourneyVideoBytes = 16 * 1024 * 1024;
// Les pages produits réutilisent des cartes de catalogue afin que le temps de build ne croisse pas avec chaque référence.
const maximumSocialImageCount = 80;
const forbiddenPublicWording = [
	'CompatAir Engine',
	'actif statistique',
	'Registre append-only',
	'Ce qui peut financer le catalogue',
	'contrat public',
	'corpus de convenance',
	'taux de complétion',
	'au moment du build',
	'marge interne',
];
const publicContactEmail = 'contact@l0g.fr';
const deprecatedPublicContactEmail = ['admin', 'toonux.com'].join('@');
const requiredPublicContactPages = new Set([
	'affiliation/index.html',
	'contact/index.html',
	'securite/index.html',
	'confidentialite/index.html',
	'mentions-legales/index.html',
]);
const glossaryLinkRequirements = new Map([
	['index.html', ['/glossaire/#fad', '/glossaire/#debit-aspire', '/glossaire/#interpolation']],
	['calculateur/index.html', ['/glossaire/#fad']],
	['methodologie/index.html', ['/glossaire/#debit-restitue', '/glossaire/#debit-aspire', '/glossaire/#interpolation', '/glossaire/#fad']],
	['sources-fiabilite/index.html', ['/glossaire/#debit-restitue', '/glossaire/#debit-aspire', '/glossaire/#interpolation']],
]);
const searchOpportunityMetadata = new Map([
	['index.html', {
		title: 'CompatAir : quel compresseur pour vos outils ?',
		description: 'Vérifiez si un compresseur peut alimenter vos outils pneumatiques : débit restitué (FAD), pression, sources constructeur et données manquantes visibles.',
	}],
	['calculateur/index.html', {
		title: 'Calculateur compresseur : débit FAD et outils | CompatAir',
		description: 'Sélectionnez vos outils et votre compresseur pour vérifier le débit restitué, la pression et la marge. Toute donnée technique manquante reste explicitement indéterminée.',
	}],
	['guides/index.html', {
		title: 'Guides compresseur et outils pneumatiques | CompatAir',
		description: 'Choisissez et utilisez un compresseur avec des guides sourcés sur le débit FAD, la cuve, le flexible, le bruit et les besoins des outils pneumatiques.',
	}],
	['methodologie/index.html', {
		title: 'Méthode de calcul compresseur-outil | CompatAir',
		description: 'Découvrez comment CompatAir compare le besoin d’un outil au débit FAD d’un compresseur : sources constructeur, calcul reproductible et limites explicites.',
	}],
	['guides/compresseur-pour-agrafeuse-cloueuse-pneumatique/index.html', {
		title: 'Compresseur pour cloueuse pneumatique : calcul | CompatAir',
		description: 'Calculez le débit d’une agrafeuse-cloueuse à partir des litres par tir et de votre cadence, puis vérifiez le FAD du compresseur à 6,3 bar.',
	}],
	['guides/bruit-compresseur-lire-decibels/index.html', {
		title: 'Bruit d’un compresseur : dB(A), LpA et LwA',
		description: 'Comment comparer les décibels de deux compresseurs ? Distinguez LpA et LwA, vérifiez la distance de mesure et les limites d’une mention « silencieux ».',
	}],
	['guides/debit-restitue-fad-vs-debit-aspire/index.html', {
		title: 'Débit FAD ou débit aspiré : lequel comparer ? | CompatAir',
		description: 'FAD, débit aspiré et débit de remplissage ne mesurent pas la même chose. Identifiez le chiffre à comparer au besoin de votre outil et à quelle pression.',
	}],
	['compresseurs/parkside-psko-248-b1/index.html', {
		title: 'Parkside PSKO 248 B1 : débit FAD et bruit | CompatAir',
		description: 'Parkside PSKO 248 B1 : FAD 149 L/min à 1 bar, 117 à 4 bar et 85 à 7 bar, cuve 24 L, 71,9 dB(A) LpA et sources officielles.',
	}],
]);
const datasetDistributionRequirements = new Map([
	['barometre-transparence/index.html', ['/data/transparency-barometer.json', '/data/transparency-barometer.csv']],
	['observatoire-qualite-documentaire/index.html', ['/data/document-quality-observatory.json', '/data/document-quality-observatory.csv']],
]);
const tradeGuidePaths = ['garage-automobile', 'atelier-poids-lourds', 'carrosserie-peinture', 'menuiserie-agencement', 'btp-chantier', 'maintenance-industrielle'];
const actionableGuidePaths = [
	'flexible-air-comprime-chantier-25-50-metres',
	'cadence-clouage-pneumatique-chantier',
	'choisir-compresseur-mobile-chantier-fad-autonomie',
	'cle-a-chocs-1-pouce-poids-lourds-debit-flexible',
	'atelier-poids-lourds-plusieurs-baies-simultaneite',
	'gonflage-grand-volume-poids-lourds-temps-securite',
];
const maintenanceSeriesId = 'audit-suivi-maintenance-air-comprime';
const maintenanceSeriesGuidePaths = [
	'audit-reseau-air-comprime-protocole-mesures',
	'fiche-intervention-air-comprime',
	'indicateurs-maintenance-air-comprime',
	'maintenance-preventive-reseau-air-comprime',
	'diagnostiquer-chute-pression-air-comprime',
	'mesurer-temps-charge-vide-compresseur',
	'detecter-mesurer-fuites-air-comprime',
	'qualite-air-comprime-iso-8573-1',
];
const compressorIdentityPages = new Map();
let largestInitialPageScriptBudget = { bytes: 0, label: '', modules: 0 };
let largestOnDemandPageScriptBudget = { bytes: 0, label: '', modules: 0 };
let calculatorOnDemandScriptBudget = { bytes: 0, modules: 0 };
let passportInitialScriptBudget = { bytes: 0, modules: 0 };
let passportOnDemandScriptBudget = { bytes: 0, modules: 0 };
let runtimeCatalogBytesGzip = 0;
let searchIndexBytesGzip = 0;
let totalArtifactBytes = 0;
let htmlArtifactBytes = 0;
let fixedFlowCompatibilityPairs = 0;

let publishedCatalogVersion = '';
const immutableAssetManifest = JSON.parse(await readFile(resolve('config/immutable-assets.json'), 'utf8'));

async function walk(directory) {
	for (const name of await readdir(directory)) {
		const file = join(directory, name);
		const info = await lstat(file);
		const label = relative(root, file);
		if (info.isSymbolicLink()) errors.push(`${label}: lien symbolique interdit dans l’artifact`);
		else if (info.isDirectory()) await walk(file);
		else if (!info.isFile()) errors.push(`${label}: type de fichier spécial interdit dans l’artifact`);
		else {
			artifactPaths.add(`/${label}`);
			totalArtifactBytes += info.size;
			if (name.endsWith('.html')) htmlArtifactBytes += info.size;
			if (name.endsWith('.map')) errors.push(`${label}: source map publique interdite`);
			else if (name.endsWith('.html')) htmlFiles.push(file);
		}
	}
}

function normalizeInternalDestination(pathname) {
	if (pathname === '/' || pathname.endsWith('/') || /\.[a-z0-9]+$/i.test(pathname)) return pathname;
	return `${pathname}/`;
}

function jsonLdNodes(value) {
	if (Array.isArray(value)) return value.flatMap(jsonLdNodes);
	if (!value || typeof value !== 'object') return [];
	return [value, ...Object.values(value).flatMap(jsonLdNodes)];
}

await walk(root);

const socialImageCount = [...artifactPaths].filter((path) => /^\/social\/[^/]+\.png$/.test(path)).length;
if (socialImageCount > maximumSocialImageCount) errors.push(`social: ${socialImageCount} cartes générées, plafond ${maximumSocialImageCount} dépassé`);

const professionalWidgetPath = '/widget/v1.1.0/compatair-widget.js';
let professionalWidgetIntegrity = '';
for (const [immutablePath, expectedIntegrity] of Object.entries(immutableAssetManifest.assets ?? {})) {
	if (!artifactPaths.has(immutablePath)) { errors.push(`${immutablePath}: ressource immuable absente`); continue; }
	const integrity = `sha384-${createHash('sha384').update(await readFile(join(root, immutablePath))).digest('base64')}`;
	if (expectedIntegrity !== integrity) errors.push(`${immutablePath}: contenu différent de l’empreinte historique épinglée`);
	if (immutablePath === professionalWidgetPath) professionalWidgetIntegrity = integrity;
}
if (!professionalWidgetIntegrity) errors.push(`${professionalWidgetPath}: widget professionnel courant absent du manifeste immuable`);

// dist is immutable during this audit; retain only parsed imports and compressed size.
const scriptModuleCache = new Map();
async function scriptClosure(entryPaths, includeDynamicImports) {
	const modules = new Set();
	async function visit(scriptPath) {
		if (modules.has(scriptPath)) return;
		modules.add(scriptPath);
		if (!artifactPaths.has(scriptPath)) { errors.push(`${scriptPath}: module JavaScript introuvable`); return; }
		let cached = scriptModuleCache.get(scriptPath);
		if (!cached) {
			const source = await readFile(join(root, scriptPath));
			errors.push(...browserTrackingErrors(source.toString('utf8'), 'javascript', scriptPath));
			let imports, parseError;
			try { imports = parseJavaScriptModuleSpecifiers(source.toString('utf8'), scriptPath); }
			catch (error) { parseError = error instanceof Error ? error.message : `${scriptPath}: JavaScript impossible à analyser`; }
			cached = { imports, parseError, gzipBytes: gzipSync(source).byteLength };
			scriptModuleCache.set(scriptPath, cached);
		}
		if (cached.parseError !== undefined) { errors.push(cached.parseError); return; }
		const imports = cached.imports;
		if (imports.unresolvedDynamicImports) errors.push(`${scriptPath}: ${imports.unresolvedDynamicImports} import(s) dynamique(s) non résoluble(s), graphe impossible à budgéter`);
		const specifiers = includeDynamicImports ? [...imports.staticImports, ...imports.dynamicImports] : imports.staticImports;
		for (const specifier of specifiers) {
			const imported = new URL(specifier, new URL(scriptPath, siteOrigin));
			if (imported.origin !== siteOrigin) { errors.push(`${scriptPath}: import JavaScript externe non budgété ${specifier}`); continue; }
			if (!imported.pathname.endsWith('.js')) { errors.push(`${scriptPath}: import non JavaScript impossible à budgéter ${specifier}`); continue; }
			await visit(imported.pathname);
		}
	}
	for (const entryPath of entryPaths) await visit(entryPath);
	let bytes = 0;
	for (const modulePath of modules) if (artifactPaths.has(modulePath)) bytes += scriptModuleCache.get(modulePath).gzipBytes;
	return { bytes, modules: modules.size };
}

const sitemapIndexPath = join(root, 'sitemap-index.xml');
if (!artifactPaths.has('/sitemap-index.xml')) errors.push('sitemap-index.xml: fichier absent');
const sitemapUrls = new Set();
if (artifactPaths.has('/sitemap-index.xml')) {
	const sitemapIndex = await readFile(sitemapIndexPath, 'utf8');
	const sitemapLocations = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => decodeXml(match[1]));
	if (sitemapLocations.length === 0) errors.push('sitemap-index.xml: aucun sitemap enfant');
	for (const location of sitemapLocations) {
		let url;
		try { url = new URL(location); } catch { errors.push(`sitemap-index.xml: URL invalide ${location}`); continue; }
		if (url.origin !== siteOrigin) { errors.push(`sitemap-index.xml: origine externe ${location}`); continue; }
		const childPath = join(root, basename(url.pathname));
		if (!artifactPaths.has(`/${basename(url.pathname)}`)) { errors.push(`sitemap-index.xml: fichier enfant absent ${url.pathname}`); continue; }
		const child = await readFile(childPath, 'utf8');
		for (const match of child.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
			const location = match[1].match(/<loc>([^<]+)<\/loc>/)?.[1];
			const lastmod = match[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
			if (!location) { errors.push(`${basename(childPath)}: entrée sans URL`); continue; }
			const value = decodeXml(location);
			const modifiedAt = lastmod ? Date.parse(lastmod) : Number.NaN;
			if (!Number.isFinite(modifiedAt)) errors.push(`${basename(childPath)}: lastmod absent ou invalide pour ${value}`);
			else if (modifiedAt > Date.now() + 5 * 60 * 1000) errors.push(`${basename(childPath)}: lastmod futur pour ${value}`);
			try {
				const pageUrl = new URL(value);
				if (pageUrl.origin !== siteOrigin) errors.push(`${basename(childPath)}: origine externe ${value}`);
				else if (pageUrl.search || pageUrl.hash) errors.push(`${basename(childPath)}: URL non canonique ${value}`);
				else if (sitemapUrls.has(value)) errors.push(`${basename(childPath)}: URL dupliquée ${value}`);
				else sitemapUrls.add(value);
			} catch { errors.push(`${basename(childPath)}: URL invalide ${value}`); }
		}
	}
}

const robotsPath = join(root, 'robots.txt');
if (!artifactPaths.has('/robots.txt')) errors.push('robots.txt: fichier absent');
else {
	const robots = await readFile(robotsPath, 'utf8');
	if (!robots.includes(`Sitemap: ${siteOrigin}/sitemap-index.xml`)) errors.push('robots.txt: déclaration du sitemap absente ou invalide');
	if (!robots.includes('Disallow: /go/')) errors.push('robots.txt: exclusion des redirections marchandes absente');
}

const securityTxtPath = '/.well-known/security.txt';
if (!artifactPaths.has(securityTxtPath)) errors.push(`${securityTxtPath}: canal de signalement absent`);
else {
	const securityTxt = await readFile(join(root, securityTxtPath), 'utf8');
	if (!securityTxt.includes('Contact: mailto:contact@l0g.fr')) errors.push(`${securityTxtPath}: contact de sécurité absent ou incorrect`);
	if (!securityTxt.includes(`Canonical: ${siteOrigin}${securityTxtPath}`)) errors.push(`${securityTxtPath}: URL canonique absente`);
	if (!securityTxt.includes(`Policy: ${siteOrigin}/securite/`)) errors.push(`${securityTxtPath}: politique de divulgation absente`);
	const expires = securityTxt.match(/^Expires:\s*(.+)$/m)?.[1];
	const expiresAt = expires ? Date.parse(expires) : Number.NaN;
	if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) errors.push(`${securityTxtPath}: expiration absente ou dépassée`);
	else if (expiresAt > Date.now() + 366 * 24 * 60 * 60 * 1000) errors.push(`${securityTxtPath}: expiration supérieure à un an`);
}

const titles = new Map();
const descriptions = new Map();
const publishedOfferIds = new Set();
if (!artifactPaths.has('/data/offers.json')) errors.push('data: snapshot des offres absent');
else {
	try {
		const offerSnapshot = JSON.parse(await readFile(join(root, '/data/offers.json'), 'utf8'));
		if (!Array.isArray(offerSnapshot.offers)) errors.push('data/offers.json: liste des offres invalide');
		else for (const offer of offerSnapshot.offers) {
			if (!/^[a-z0-9-]{1,100}$/.test(offer.id ?? '')) errors.push(`data/offers.json: identifiant d’offre invalide ${offer.id ?? 'absent'}`);
			else if (publishedOfferIds.has(offer.id)) errors.push(`data/offers.json: identifiant d’offre dupliqué ${offer.id}`);
			else publishedOfferIds.add(offer.id);
		}
	} catch { errors.push('data/offers.json: JSON invalide'); }
}
const sitePaths = new Set(htmlFiles.map((file) => {
	const rel = relative(root, file);
	return rel === 'index.html' ? '/' : `/${rel.replace(/index\.html$/, '')}`;
}));
const indexablePaths = new Set([...sitemapUrls].map((url) => new URL(url).pathname));
const incomingIndexableLinks = new Map([...indexablePaths].map((path) => [path, 0]));
const generatedCompatibilityPages = [...sitePaths].filter((path) => path.startsWith('/compatibilite/'));
if (generatedCompatibilityPages.length > 0) errors.push(`compatibilité: ${generatedCompatibilityPages.length} pages de couples générées, génération quadratique interdite`);
const generatedAffiliateRedirectPages = [...sitePaths].filter((path) => path.startsWith('/go/'));
if (generatedAffiliateRedirectPages.length > 0) errors.push(`affiliation: ${generatedAffiliateRedirectPages.length} redirections statiques générées, frontière serveur obligatoire`);
if (htmlArtifactBytes > maximumHtmlArtifactBytes) errors.push(`artifact: HTML ${Math.ceil(htmlArtifactBytes / 1024 / 1024)} Mo, budget ${maximumHtmlArtifactBytes / 1024 / 1024} Mo dépassé`);
if (totalArtifactBytes > maximumTotalArtifactBytes) errors.push(`artifact: poids total ${Math.ceil(totalArtifactBytes / 1024 / 1024)} Mo, budget ${maximumTotalArtifactBytes / 1024 / 1024} Mo dépassé`);

let explorableCompatibilityPairs = 0;
let parametricCompatibilityPairs = 0;
if (!artifactPaths.has('/data/catalog.json') || !artifactPaths.has('/data/verdicts.json')) errors.push('data: catalogue ou verdicts absents pour contrôler les URL de compatibilité');
else {
	const catalog = auditedCatalog;
	publishedCatalogVersion = catalog.catalogVersion ?? '';
	const verdicts = JSON.parse(await readFile(join(root, '/data/verdicts.json'), 'utf8'));
	validateVerdictPublication(verdicts, catalog);
	fixedFlowCompatibilityPairs = catalog.compressors.length * catalog.tools.filter(tool => tool.demandModel === 'fixed-flow').length;
	parametricCompatibilityPairs = catalog.compressors.length * catalog.tools.filter(tool => tool.demandModel !== 'fixed-flow').length;
	explorableCompatibilityPairs = catalog.compressors.length * catalog.tools.length;
	if (catalog.scope?.explorable_combination_count !== explorableCompatibilityPairs || catalog.scope?.fixed_verdict_count !== fixedFlowCompatibilityPairs || fixedFlowCompatibilityPairs + parametricCompatibilityPairs !== explorableCompatibilityPairs) errors.push('data: partition des couples calculables incohérente');
}

if (!artifactPaths.has('/data/runtime-catalog.json')) errors.push('data: catalogue d’exécution absent');
else {
	const runtimeCatalogBytes = await readFile(join(root, '/data/runtime-catalog.json'));
	const runtimeCatalog = JSON.parse(runtimeCatalogBytes);
	runtimeCatalogBytesGzip = gzipSync(runtimeCatalogBytes).byteLength;
	if (!publishedCatalogVersion || runtimeCatalog.catalogVersion !== publishedCatalogVersion) errors.push('data/runtime-catalog.json: version source différente du catalogue public');
	if (runtimeCatalogBytesGzip > maximumRuntimeCatalogBytesGzip) errors.push(`data/runtime-catalog.json: ${Math.ceil(runtimeCatalogBytesGzip / 1024)} Ko gzip, budget ${maximumRuntimeCatalogBytesGzip / 1024} Ko dépassé`);
}

if (!artifactPaths.has('/data/search-index.json')) errors.push('data: index de recherche externe absent');
else {
	const searchIndexBytes = await readFile(join(root, '/data/search-index.json'));
	const searchIndex = JSON.parse(searchIndexBytes);
	searchIndexBytesGzip = gzipSync(searchIndexBytes).byteLength;
	if (!Array.isArray(searchIndex) || searchIndex.some((item) => !item.title || !item.type || !item.url || typeof item.keywords !== 'string')) errors.push('data/search-index.json: structure invalide');
	if (searchIndexBytesGzip > maximumSearchIndexBytesGzip) errors.push(`data/search-index.json: ${Math.ceil(searchIndexBytesGzip / 1024)} Ko gzip, budget ${maximumSearchIndexBytesGzip / 1024} Ko dépassé`);
	for (const guidePath of maintenanceSeriesGuidePaths.slice(0, 3)) {
		const item = searchIndex.find((entry) => entry.url === `/guides/${guidePath}/`);
		if (!item || !item.keywords.includes('Audit, suivi et maintenance')) errors.push(`data/search-index.json: contexte de série absent pour ${guidePath}`);
	}
}

const machineDataPaths = [
	'/data/agent-knowledge.json', '/data/agent-knowledge.ndjson', '/data/agent-knowledge-manifest.json',
	'/data/catalog.ndjson', '/data/evidence-history.ndjson', '/data/citations.ndjson',
	'/data/changefeed.json', '/data/changefeed.ndjson', '/data/freshness.json', '/data/integrity.json', '/data/catalog-dcat.jsonld',
	'/openapi/compatair-2026-07-15.json', '/openapi/ucp-2026-07-15.json', '/openrpc/ucp-2026-07-15.json',
	'/schemas/ucp-compatibility-2026-07-15.json', '/.well-known/ucp', '/llms.txt', '/llms-full.txt',
];
for (const path of machineDataPaths) if (!artifactPaths.has(path)) errors.push(`${path}: surface machine obligatoire absente`);

if (artifactPaths.has('/data/agent-knowledge.json') && artifactPaths.has('/data/agent-knowledge.ndjson') && artifactPaths.has('/data/agent-knowledge-manifest.json')) {
	try {
		const knowledge = JSON.parse(await readFile(join(root, '/data/agent-knowledge.json'), 'utf8'));
		const ndjson = (await readFile(join(root, '/data/agent-knowledge.ndjson'), 'utf8')).trim().split('\n').filter(Boolean).map((line) => JSON.parse(line));
		const manifest = JSON.parse(await readFile(join(root, '/data/agent-knowledge-manifest.json'), 'utf8'));
		if (!Array.isArray(knowledge) || knowledge.length === 0 || ndjson.length !== knowledge.length || manifest.records !== knowledge.length) errors.push('agent-knowledge: nombres de documents incohérents');
		if (knowledge.some((item) => !item.id || !item.url || !item.content_sha256 || !['fr', 'en'].includes(item.locale))) errors.push('agent-knowledge: document sans identité, URL, langue ou empreinte');
		if (!manifest.languages?.fr || !manifest.languages?.en || !['complete_machine_translation', 'incomplete'].includes(manifest.languages.en.status)) errors.push('agent-knowledge: couverture linguistique non publiée');
		if ((manifest.languages.en.human_reviewed_guides ?? 0) > manifest.languages.en.full_text_guides) errors.push('agent-knowledge: couverture revue supérieure aux traductions publiées');
	} catch { errors.push('agent-knowledge: JSON ou NDJSON invalide'); }
}

if (artifactPaths.has('/data/integrity.json')) {
	try {
		const integrity = JSON.parse(await readFile(join(root, '/data/integrity.json'), 'utf8'));
		if (integrity.algorithm !== 'sha-256' || !Array.isArray(integrity.artifacts) || integrity.artifacts.length < 10) errors.push('data/integrity.json: manifeste incomplet');
		for (const entry of integrity.artifacts ?? []) {
			if (!artifactPaths.has(entry.path)) { errors.push(`data/integrity.json: artefact absent ${entry.path}`); continue; }
			const bytes = await readFile(join(root, entry.path));
			if (entry.bytes !== bytes.byteLength || entry.sha256 !== createHash('sha256').update(bytes).digest('hex')) errors.push(`data/integrity.json: empreinte incohérente ${entry.path}`);
		}
	} catch { errors.push('data/integrity.json: JSON invalide'); }
}

if (artifactPaths.has('/data/changefeed.json') && artifactPaths.has('/data/changefeed.ndjson')) {
	try {
		const changefeed = JSON.parse(await readFile(join(root, '/data/changefeed.json'), 'utf8'));
		const lines = (await readFile(join(root, '/data/changefeed.ndjson'), 'utf8')).trim().split('\n').filter(Boolean).map((line) => JSON.parse(line));
		if (!Array.isArray(changefeed.events) || lines.length !== changefeed.events.length || changefeed.events.some((event) => !event.id || !event.version || !event.observed_at || !event.canonical_url)) errors.push('changefeed: événements incomplets ou distributions incohérentes');
	} catch { errors.push('changefeed: JSON ou NDJSON invalide'); }
}

if (artifactPaths.has('/.well-known/ucp')) {
	try {
		const profile = JSON.parse(await readFile(join(root, '/.well-known/ucp'), 'utf8'));
		const capability = profile.ucp?.capabilities?.['fr.compatair.air.compatibility']?.[0];
		const transports = profile.ucp?.services?.['fr.compatair.air'] ?? [];
		if (profile.ucp?.version !== '2026-04-08' || capability?.version !== '2026-07-15') errors.push('.well-known/ucp: version ou capability invalide');
		if (!transports.some((item) => item.transport === 'rest') || !transports.some((item) => item.transport === 'mcp')) errors.push('.well-known/ucp: bindings REST ou MCP absents');
		if (capability?.config?.read_only !== true || capability?.config?.accepts_pii !== false || capability?.config?.accepts_payment !== false || capability?.config?.mutates_commerce_state !== false) errors.push('.well-known/ucp: frontière de sécurité non déclarée');
	} catch { errors.push('.well-known/ucp: JSON invalide'); }
}

for (const path of ['/ucp/index.html', '/en/ucp/index.html']) {
	if (!artifactPaths.has(path)) errors.push(`${path}: documentation UCP absente`);
	else {
		const html = await readFile(join(root, path), 'utf8');
		for (const marker of ['fr.compatair.air.compatibility', '/.well-known/ucp', 'canonical_url', '/data/integrity.json', '/data/changefeed.json']) if (!html.includes(marker)) errors.push(`${path}: élément documentaire UCP absent ${marker}`);
	}
}

if (!artifactPaths.has('/data/release.json')) errors.push('data/release.json: preuve de release absente');
else {
	try {
		const release = JSON.parse(await readFile(join(root, '/data/release.json'), 'utf8'));
		if (release.schemaVersion !== '1.0.0') errors.push('data/release.json: schemaVersion invalide');
		if (release.gitSha !== 'development' && !/^[0-9a-f]{40}$/.test(release.gitSha ?? '')) errors.push('data/release.json: SHA Git invalide');
		if (process.env.GITHUB_ACTIONS === 'true' && release.gitSha !== process.env.GITHUB_SHA) errors.push(`data/release.json: SHA ${release.gitSha ?? 'absent'} différent du SHA GitHub ${process.env.GITHUB_SHA ?? 'absent'}`);
	} catch {
		errors.push('data/release.json: JSON invalide');
	}
}

const csvArtifacts = new Map([
	['/data/transparency-barometer.csv', ['edition', 'published_at', 'brand', 'status', 'rank', 'sample_size']],
	['/data/document-quality-observatory.csv', ['published_at', 'metric', 'status', 'value', 'numerator', 'denominator', 'definition']],
]);
for (const [path, requiredColumns] of csvArtifacts) {
	if (!artifactPaths.has(path)) { errors.push(`${path}: export CSV absent`); continue; }
	const csv = await readFile(join(root, path), 'utf8');
	const header = csv.split(/\r?\n/, 1)[0];
	for (const column of requiredColumns) if (!header.includes(`"${column}"`)) errors.push(`${path}: colonne obligatoire absente ${column}`);
	if (!csv.endsWith('\r\n')) errors.push(`${path}: fin de ligne CSV CRLF absente`);
}

if (!artifactPaths.has('/calculateur/index.html')) errors.push('recommandation contrefactuelle: calculateur rendu absent');
else {
	const calculatorHtml = await readFile(join(root, '/calculateur/index.html'), 'utf8');
	try {
		const optionsJson = await readFile(join(root, '/calculateur/options.json'), 'utf8');
		if (calculatorHtml.includes('data-tool-options') || calculatorHtml.includes('data-integrity=')) throw new Error('ancien chargement global encore présent');
		const options = JSON.parse(optionsJson);
		const catalogTools = JSON.parse(await readFile(join(root, '/data/catalog.json'), 'utf8')).tools;
		if (!Array.isArray(options) || options.length !== catalogTools.length || new Set(options.map(row => row[1])).size !== catalogTools.length) throw new Error('références absentes ou dupliquées');
		const byId = new Map(options.map(row => [row[1], row]));
		for (const tool of catalogTools) {
			const row = byId.get(tool.id);
			const identifiers = catalogSearchIdentifiers(tool.brand, tool.model, [tool.label, tool.id, tool.mpn, tool.ean, tool.gtin, ...tool.distributorSkus.map(entry => entry.sku), ...tool.identifierAliases.map(entry => entry.value)]);
			if (!row || !isDeepStrictEqual(new Set(catalogOptionIdentifiers(tool.id, row[0], row[3])), new Set(identifiers))) throw new Error(`identifiants altérés pour ${tool.id}`);
			const expectedDemand = { demandModel: tool.demandModel };
			if (tool.workingPressureBar.typical !== undefined) expectedDemand.pressure = tool.workingPressureBar.typical;
			if (tool.demandModel === 'fixed-flow') expectedDemand.airflow = tool.airflowLpm.typical;
			if (tool.demandModel === 'per-action') { expectedDemand.airPerAction = tool.airPerActionLiters; expectedDemand.actionLabel = tool.actionLabel; }
			if (Array.isArray(row[4]) && (row[4].length !== 2 || !row[4].every(Number.isFinite))) throw new Error(`besoin compact invalide pour ${tool.id}`);
			const actualDemand = Array.isArray(row[4]) ? { demandModel: 'fixed-flow', airflow: row[4][0], pressure: row[4][1] } : row[4];
			if (!isDeepStrictEqual(actualDemand, expectedDemand)) throw new Error(`besoin altéré pour ${tool.id}`);
		}
	} catch (error) { errors.push(`calculateur: catalogue compact incohérent (${error.message})`); }
	for (const marker of ['data-primary-surface="calculator"', 'data-counterfactual', 'data-counterfactual-result', 'data-counterfactual-boundary', 'data-decision-answer-first', 'data-scenario-context', 'data-scenario-result-links', 'data-contextual-compare', 'data-result-mode="essential"', 'name="buyerProfile"', 'name="powerSupply"', 'name="mobilityFilter"', 'name="maximumBudget"', 'Une référence brute est acceptée', 'Trois solutions adaptées à votre contexte', 'Comparer ces trois compresseurs pour ce besoin', 'Préparer mon installation', 'manomètre et un essai avec l’outil en charge', 'name="measuredPressureDrop"', 'name="measuredLeak"', 'name="supplyPressure"']) {
		if (!calculatorHtml.includes(marker)) errors.push(`recommandation contrefactuelle: marqueur absent ${marker}`);
	}
}

if (!artifactPaths.has('/scanner/index.html')) errors.push('parcours de décision: scanner rendu absent');
else {
	const scannerHtml = await readFile(join(root, '/scanner/index.html'), 'utf8');
	for (const marker of ['data-decision-visual="identify"', 'Numéro indiqué sur l’étiquette', 'Correspondance exacte par référence fabricant', 'Comparer les trois compresseurs compatibles']) {
		if (!scannerHtml.includes(marker)) errors.push(`parcours de décision scanner: marqueur absent ${marker}`);
	}
}

if (!artifactPaths.has('/comparateur/index.html')) errors.push('parcours de décision: comparateur rendu absent');
else {
	const comparisonHtml = await readFile(join(root, '/comparateur/index.html'), 'utf8');
	for (const marker of ['data-decision-visual="compare"', 'data-compare-search', 'data-compare-selected', 'data-context-section', 'data-context-need', 'data-context-cards', 'data-context-passport', 'Même besoin, mêmes règles', 'Comparer n’est pas classer', 'La référence brute est acceptée', 'Préparer l’installation de ce modèle']) {
		if (!comparisonHtml.includes(marker)) errors.push(`parcours de décision comparateur: marqueur absent ${marker}`);
	}
}

if (!artifactPaths.has('/passeport/index.html')) errors.push('plan installation: Passeport rendu absent');
else {
	const passportHtml = await readFile(join(root, '/passeport/index.html'), 'utf8');
	for (const marker of ['data-installation-plan', 'data-plan-before-purchase', 'data-plan-before-commissioning', 'data-commission', 'data-monitoring', 'data-maintenance', '/mise-en-service/', '/suivi-exploitation/', '/maintenance-preventive/', 'Plan d’installation contextualisé', 'Confirmé par une source', 'À mesurer sur site', 'Non documenté', 'Imprimer la checklist', 'Valider sur site', 'Suivre dans le temps', 'Planifier la maintenance']) {
		if (!passportHtml.includes(marker)) errors.push(`plan installation: marqueur absent ${marker}`);
	}
}

if (!artifactPaths.has('/mise-en-service/index.html')) errors.push('recette terrain: page rendue absente');
else {
	const commissioningHtml = await readFile(join(root, '/mise-en-service/index.html'), 'utf8');
	for (const marker of ['data-commissioning-root', 'data-commissioning-form', 'data-derived-drop', 'data-commissioning-result', 'data-updated-passport', 'data-start-monitoring', 'data-commissioning-prerequisites', '/suivi-exploitation/', 'Évaluer la mise en service', 'Planifier un prochain contrôle', 'Télécharger le reçu PDF', 'essai réel en charge', 'ne certifie pas l’installation']) {
		if (!commissioningHtml.includes(marker)) errors.push(`recette terrain: marqueur absent ${marker}`);
	}
}

if (!artifactPaths.has('/suivi-exploitation/index.html')) errors.push('suivi exploitation: page rendue absente');
else {
	const operationHtml = await readFile(join(root, '/suivi-exploitation/index.html'), 'utf8');
	for (const marker of ['data-operation-root', 'data-operation-form', 'data-operation-result', 'data-operation-history-list', 'data-download-operation-pdf', 'data-download-operation-json', 'data-diagnose-link', 'data-operation-maintenance', '/diagnostic-intervention/', '/maintenance-preventive/', 'Comparer à la recette initiale', 'Diagnostiquer cet écart', 'Planifier la maintenance', 'Échéance constructeur non documentée', '0,1 bar', '5 L/min']) {
		if (!operationHtml.includes(marker)) errors.push(`suivi exploitation: marqueur absent ${marker}`);
	}
}

if (!artifactPaths.has('/diagnostic-intervention/index.html')) errors.push('diagnostic intervention: page rendue absente');
else {
	const interventionHtml = await readFile(join(root, '/diagnostic-intervention/index.html'), 'utf8');
	for (const marker of ['data-intervention-root', 'data-intervention-form', 'data-diagnostic-steps', 'data-intervention-result', 'data-intervention-history-list', 'data-download-intervention-pdf', 'data-download-intervention-json', 'data-result-maintenance', '/maintenance-preventive/', 'Évaluer la contre-mesure', 'Aucune cause n’est déduite automatiquement', 'Une amélioration ne clôt pas l’écart', 'Planifier la maintenance']) {
		if (!interventionHtml.includes(marker)) errors.push(`diagnostic intervention: marqueur absent ${marker}`);
	}
}

if (!artifactPaths.has('/maintenance-preventive/index.html')) errors.push('maintenance préventive: page rendue absente');
else {
	const maintenanceHtml = await readFile(join(root, '/maintenance-preventive/index.html'), 'utf8');
	for (const marker of ['data-maintenance-root', 'data-maintenance-answer', 'data-maintenance-recommendations', 'data-maintenance-charts', 'data-maintenance-task-form', 'data-maintenance-record-form', 'data-maintenance-timeline-list', 'data-maintenance-portfolio-list', 'data-print-maintenance-copy', 'data-download-maintenance-json', 'Imprimer la fiche atelier', 'aucun intervalle générique', 'Un signal répété n’est pas encore une cause', 'Jusqu’à 20 Passeports']) {
		if (!maintenanceHtml.includes(marker)) errors.push(`maintenance préventive: marqueur absent ${marker}`);
	}
}

if (!artifactPaths.has('/index.html')) errors.push('poste de contrôle: accueil rendu absent');
else {
	const homeHtml = await readFile(join(root, '/index.html'), 'utf8');
	const catalogCount = auditedCatalog.compressors.length + auditedCatalog.tools.length;
	if (!homeHtml.includes(`<span class="brand-corpus"><small>Catalogue</small><strong>${catalogCount}</strong>`)) {
		errors.push('accueil: compteur du catalogue absent du HTML initial ou incohérent avec le catalogue publié');
	}
	for (const marker of ['home-catalog-counts', 'home-snapshot-scope', 'data-home-video-stage', '/media/compatair-parcours-utilisateur-complet.mp4', 'Chiffres et limites du catalogue', '/calculateur/', '/radar-contradictions/', '/graphe-preuve/', '/scanner/', '/observatoire-qualite-documentaire/']) {
		if (!homeHtml.includes(marker)) errors.push(`poste de contrôle: accès ou marqueur absent ${marker}`);
	}
	const videoTag = homeHtml.match(/<video\b[^>]*\bdata-home-video(?=\s|>)[^>]*>/)?.[0] ?? '';
	for (const attribute of ['controls', 'playsinline', 'preload="none"', 'loading="lazy"', 'width="1920"', 'height="1080"']) {
		if (!videoTag.includes(` ${attribute}`)) errors.push(`poste de contrôle: attribut vidéo absent ${attribute}`);
	}
	for (const forbiddenMarker of ['data-home-video-launch', 'requestFullscreen', 'webkitEnterFullscreen', 'is-fallback-fullscreen']) {
		if (homeHtml.includes(forbiddenMarker)) errors.push(`poste de contrôle: lancement plein écran automatique encore présent ${forbiddenMarker}`);
	}
}

const journeyVideoPath = '/media/compatair-parcours-utilisateur-complet.mp4';
if (!artifactPaths.has(journeyVideoPath)) errors.push(`parcours vidéo: ressource absente ${journeyVideoPath}`);
else {
	const journeyVideoInfo = await lstat(join(root, journeyVideoPath));
	if (journeyVideoInfo.size > maximumJourneyVideoBytes) errors.push(`parcours vidéo: ${Math.ceil(journeyVideoInfo.size / 1024 / 1024)} Mo, budget ${maximumJourneyVideoBytes / 1024 / 1024} Mo dépassé`);
}

if (!artifactPaths.has('/data/transparency-barometer.json') || !artifactPaths.has('/barometre-transparence/index.html')) errors.push('baromètre: snapshot ou page rendue absent');
else {
	const snapshot = JSON.parse(await readFile(join(root, '/data/transparency-barometer.json'), 'utf8'));
	const html = await readFile(join(root, '/barometre-transparence/index.html'), 'utf8');
	const unpublishedMessage = 'Classement non publié à ce stade';
	for (const marker of ['barometer-score-model', 'barometer-summary', 'DEUX MESURES SÉPARÉES', 'Couverture des données constructeur']) {
		if (!html.includes(marker)) errors.push(`baromètre: explication visuelle absente ${marker}`);
	}
	if (snapshot.rankingPublished && html.includes(unpublishedMessage)) errors.push('baromètre: le rendu affirme que le classement n’est pas publié alors que le snapshot publie des rangs officiels');
	if (!snapshot.rankingPublished && !html.includes(unpublishedMessage)) errors.push('baromètre: l’avertissement de classement non publié manque alors que le snapshot est provisoire');
	for (const brand of snapshot.brands ?? []) {
		if (brand.status === 'official' && !html.includes(`<span class="barometer-rank">#${brand.rank}</span>`)) errors.push(`baromètre: rang officiel rendu absent pour ${brand.brand}`);
		if (brand.status !== 'official' && !html.includes(`<span class="barometer-rank">Provisoire</span>`)) errors.push(`baromètre: statut provisoire rendu absent pour ${brand.brand}`);
	}
}

for (const tradeGuidePath of tradeGuidePaths) {
	const artifactPath = `/guides/metiers/${tradeGuidePath}/index.html`;
	if (!artifactPaths.has(artifactPath)) { errors.push(`guide métier: page absente ${tradeGuidePath}`); continue; }
	const html = await readFile(join(root, artifactPath), 'utf8');
	for (const marker of [`data-trade-guide="${tradeGuidePath}"`, 'trade-instrument', 'trade-process', 'trade-check-grid', 'Limite publiée', 'Dossiers techniques']) {
		if (!html.includes(marker)) errors.push(`guide métier ${tradeGuidePath}: structure longue absente ${marker}`);
	}
	{
		for (const marker of [`data-trade-longform="${tradeGuidePath}"`, 'trade-scenario-grid', 'trade-air-map', 'trade-evidence-table-wrap', 'trade-field-timeline', 'trade-source-grid', 'Sources primaires']) {
			if (!html.includes(marker)) errors.push(`guide métier ${tradeGuidePath}: dossier approfondi absent ${marker}`);
		}
		if ((html.match(/href="\/calculateur\/#scenario=/g) ?? []).length < 3) errors.push(`guide métier ${tradeGuidePath}: trois scénarios métier préremplis requis`);
		if ((html.match(/rel="noopener"/g) ?? []).length < 4) errors.push(`guide métier ${tradeGuidePath}: quatre sources primaires reliées requises`);
	}
}

for (const actionableGuidePath of actionableGuidePaths) {
	const artifactPath = `/guides/${actionableGuidePath}/index.html`;
	if (!artifactPaths.has(artifactPath)) { errors.push(`guide actionnable: page absente ${actionableGuidePath}`); continue; }
	const html = await readFile(join(root, artifactPath), 'utf8');
	for (const marker of ['data-guide-audiences="professionnel"', 'article-infographic', '/calculateur/#scenario=', 'Vérifier ce guide avec un outil réel']) {
		if (!html.includes(marker)) errors.push(`guide actionnable ${actionableGuidePath}: marqueur absent ${marker}`);
	}
}

const maintenanceSeriesHubPath = '/guides/dossiers/audit-suivi-maintenance-air-comprime/index.html';
if (!artifactPaths.has(maintenanceSeriesHubPath)) errors.push('dossier audit et maintenance: page rendue absente');
else {
	const html = await readFile(join(root, maintenanceSeriesHubPath), 'utf8');
	for (const marker of [`data-editorial-series="${maintenanceSeriesId}"`, 'Quatre statuts, aucune moyenne trompeuse', 'Créer le point zéro', 'Contre-mesure']) {
		if (!html.includes(marker)) errors.push(`dossier audit et maintenance: marqueur absent ${marker}`);
	}
	for (const guidePath of maintenanceSeriesGuidePaths) if (!html.includes(`href="/guides/${guidePath}/"`)) errors.push(`dossier audit et maintenance: guide non relié ${guidePath}`);
}
for (const guidePath of maintenanceSeriesGuidePaths) {
	const artifactPath = `/guides/${guidePath}/index.html`;
	if (!artifactPaths.has(artifactPath)) { errors.push(`dossier audit et maintenance: guide absent ${guidePath}`); continue; }
	const html = await readFile(join(root, artifactPath), 'utf8');
	if (!html.includes(`data-guide-series="${maintenanceSeriesId}"`) || !html.includes('href="/guides/dossiers/audit-suivi-maintenance-air-comprime/"')) errors.push(`dossier audit et maintenance: appartenance de série absente ${guidePath}`);
}
for (const path of ['/mise-en-service/index.html', '/suivi-exploitation/index.html', '/diagnostic-intervention/index.html', '/maintenance-preventive/index.html']) {
	if (!artifactPaths.has(path)) errors.push(`parcours terrain: page absente ${path}`);
	else if (!(await readFile(join(root, path), 'utf8')).includes('data-lifecycle-guides=')) errors.push(`parcours terrain: passerelle éditoriale absente ${path}`);
}

if (!artifactPaths.has('/data/document-quality-observatory.json') || !artifactPaths.has('/observatoire-qualite-documentaire/index.html')) errors.push('observatoire documentaire: snapshot ou page rendue absent');
else {
	const snapshot = JSON.parse(await readFile(join(root, '/data/document-quality-observatory.json'), 'utf8'));
	const html = await readFile(join(root, '/observatoire-qualite-documentaire/index.html'), 'utf8');
	const { correctionLeadTime, multiPressureFad, referenceStability, contradictionResponses } = snapshot.metrics ?? {};
	const program = snapshot.measurementProgram;
	if (!correctionLeadTime || !multiPressureFad || !referenceStability || !contradictionResponses) errors.push('observatoire documentaire: quatre métriques obligatoires absentes');
	else {
		if ((correctionLeadTime.status === 'insufficient_data') !== html.includes('Non mesurable')) errors.push('observatoire documentaire: état du délai de correction incohérent entre le JSON et la page');
		if (!html.includes(`${multiPressureFad.availableCount} compresseurs sur ${multiPressureFad.eligibleCount}`)) errors.push('observatoire documentaire: dénominateur FAD absent du rendu');
		if (!html.includes(`${referenceStability.monitoredCount} MPN sous surveillance`)) errors.push('observatoire documentaire: périmètre de stabilité absent du rendu');
		if (!html.includes(`${contradictionResponses.answeredCount} réponses publiées sur ${contradictionResponses.totalCount}`)) errors.push('observatoire documentaire: taux de réponse absent du rendu');
	}
	if (!program?.baseline || !program?.trend || !program?.targets || !Array.isArray(program.history)) errors.push('observatoire documentaire: baseline, tendance, objectifs ou historique mensuel absents');
	else {
		if (program.history[0]?.kind !== 'baseline' || program.baseline.period !== program.history[0]?.period) errors.push('observatoire documentaire: ligne de base incohérente');
		if (program.history.length < 2 && program.trend.status !== 'insufficient_data') errors.push('observatoire documentaire: tendance revendiquée avec moins de deux périodes');
		if (!html.includes('data-observatory-program') || !html.includes('Ligne de base') || !html.includes('Objectifs internes')) errors.push('observatoire documentaire: programme de mesure absent du rendu');
	}
	for (const marker of ['data-observatory-visual', 'data-observatory-answer', 'Les quatre indicateurs']) if (!html.includes(marker)) errors.push(`observatoire documentaire: hiérarchie visuelle absente ${marker}`);
}

if (!artifactPaths.has('/data/contradiction-radar.json') || !artifactPaths.has('/radar-contradictions/index.html')) errors.push('radar des contradictions: snapshot ou page rendue absent');
else {
	const snapshot = JSON.parse(await readFile(join(root, '/data/contradiction-radar.json'), 'utf8'));
	const html = await readFile(join(root, '/radar-contradictions/index.html'), 'utf8');
	const expectedChannels = ['manual', 'manufacturer', 'merchant', 'measured'];
	if (JSON.stringify(snapshot.channels) !== JSON.stringify(expectedChannels)) errors.push('radar des contradictions: quatre canaux obligatoires absents ou réordonnés');
	if (snapshot.summary?.totalCount !== snapshot.records?.length) errors.push('radar des contradictions: résumé incohérent');
	if (!html.includes('Aucune valeur versée dans ce canal.')) errors.push('radar des contradictions: état de canal vide absent du rendu');
	for (const marker of ['data-radar-visual', 'data-contradiction-radar', 'Chaque affirmation reste attachée à sa source']) if (!html.includes(marker)) errors.push(`radar des contradictions: hiérarchie visuelle absente ${marker}`);
	for (const record of snapshot.records ?? []) {
		if (!html.includes(record.subject)) errors.push(`radar des contradictions: entrée absente du rendu ${record.id}`);
		if ((record.claims?.length ?? 0) < 2) errors.push(`radar des contradictions: moins de deux affirmations ${record.id}`);
		for (const claim of record.claims ?? []) if (!html.includes(claim.value) || claim.evidence?.id !== claim.evidenceId) errors.push(`radar des contradictions: affirmation ou preuve incohérente ${record.id}/${claim.id}`);
		if (record.decision?.outcome === 'retain_claim' && !record.claims.some((claim) => claim.id === record.decision.selectedClaimId)) errors.push(`radar des contradictions: décision sans affirmation ${record.id}`);
		if (record.decision?.outcome !== 'retain_claim' && record.decision?.selectedClaimId !== null) errors.push(`radar des contradictions: fusion silencieuse possible ${record.id}`);
	}
}

const evidenceDirectoryHtml = artifactPaths.has('/preuves/index.html') ? await readFile(join(root, '/preuves/index.html'), 'utf8') : '';
for (const marker of ['data-evidence-visual', 'data-evidence-register', 'Un point de départ déclaré']) if (!evidenceDirectoryHtml.includes(marker)) errors.push(`historique des preuves: structure publique absente ${marker}`);

const sourceDirectoryHtml = artifactPaths.has('/sources-fiabilite/index.html') ? await readFile(join(root, '/sources-fiabilite/index.html'), 'utf8') : '';
for (const marker of ['data-source-confidence-visual', 'data-source-register', 'Une lettre technique, un libellé humain']) if (!sourceDirectoryHtml.includes(marker)) errors.push(`sources et fiabilité: structure publique absente ${marker}`);

for (const path of ['/methodologie/index.html', '/gouvernance-editoriale/index.html', '/affiliation/index.html', '/corrections/index.html', '/contact/index.html', '/confidentialite/index.html', '/cookies/index.html', '/securite/index.html']) {
	if (!artifactPaths.has(path)) errors.push(`page institutionnelle: page absente ${path}`);
	else if (!(await readFile(join(root, path), 'utf8')).includes('institutional-map')) errors.push(`page institutionnelle: harmonisation visuelle absente ${path}`);
}

if (!artifactPaths.has('/confiance/index.html')) errors.push('centre de confiance: page rendue absente');
else {
	const html = await readFile(join(root, '/confiance/index.html'), 'utf8');
	for (const marker of ['data-trust-center', 'trust-chain-map', 'trust-proof-grid', 'trust-technical-stack', 'contact@l0g.fr']) if (!html.includes(marker)) errors.push(`centre de confiance: marqueur absent ${marker}`);
}

for (const path of ['/api/index.html', '/mcp-documentation/index.html', '/ucp/index.html', '/agents/index.html', '/recu-compatibilite/index.html', '/impact-compatibilite/index.html', '/graphe-preuve/index.html']) {
	if (!artifactPaths.has(path)) errors.push(`surface technique: page absente ${path}`);
	else if (!(await readFile(join(root, path), 'utf8')).includes('data-technical-surface-nav')) errors.push(`surface technique: navigation commune absente ${path}`);
}

if (!artifactPaths.has('/graphe-preuve/index.html')) errors.push('graphe de preuve: page rendue absente');
else {
	const html = await readFile(join(root, '/graphe-preuve/index.html'), 'utf8');
	for (const marker of ['data-proof-graph', 'data-graph-layer="verdict"', 'data-graph-layer="calculation"', 'data-graph-layer="field"', 'data-graph-layer="evidence"', 'data-graph-layer="version"', 'data-simulation-form']) if (!html.includes(marker)) errors.push(`graphe de preuve: marqueur absent ${marker}`);
	if (!html.includes('/data/catalog.json') || !html.includes('/data/verdicts.json')) errors.push('graphe de preuve: snapshots publics non reliés');
}

const editorialHubs = new Map([
	['/guides/particuliers/index.html', 'particulier'],
	['/guides/professionnels/index.html', 'professionnel'],
	['/guides/metiers/garage-automobile/index.html', 'garage-automobile'],
	['/guides/metiers/atelier-poids-lourds/index.html', 'atelier-poids-lourds'],
	['/guides/metiers/carrosserie-peinture/index.html', 'carrosserie-peinture'],
	['/guides/metiers/menuiserie-agencement/index.html', 'menuiserie-agencement'],
	['/guides/metiers/btp-chantier/index.html', 'btp-chantier'],
	['/guides/metiers/maintenance-industrielle/index.html', 'maintenance-industrielle'],
]);
for (const [path, marker] of editorialHubs) {
	if (!artifactPaths.has(path)) errors.push(`parcours éditorial: page rendue absente ${path}`);
	else if (!(await readFile(join(root, path), 'utf8')).includes(`data-editorial-hub="${marker}"`)) errors.push(`parcours éditorial: marqueur absent ${path}`);
}

const discoveryHubs = new Map([
	['/guides/index.html', ['data-discovery-hub="guides"', 'data-guide-shortcuts', 'data-guide-directory', 'data-directory-pagination']],
	['/guides/particuliers/index.html', ['data-hub-signal="guides"', 'data-guide-directory', 'data-directory-pagination']],
	['/guides/professionnels/index.html', ['data-hub-signal="guides"', 'data-guide-directory', 'data-directory-pagination']],
	['/comparatifs/index.html', ['data-discovery-hub="comparatifs"', 'comparison-summary']],
	['/marques/index.html', ['data-discovery-hub="marques"', 'data-primary-surface="brands"', 'class="directory-pagination"']],
	['/glossaire/index.html', ['data-discovery-hub="glossaire"', 'data-primary-surface="glossary"', 'data-glossary-hub', 'data-glossary-search']],
	['/recherche/index.html', ['data-discovery-hub="recherche"', 'data-search-hub', 'data-search-more']],
]);
for (const [path, markers] of discoveryHubs) {
	if (!artifactPaths.has(path)) errors.push(`hub de découverte: page rendue absente ${path}`);
	else {
		const html = await readFile(join(root, path), 'utf8');
		for (const marker of markers) if (!html.includes(marker)) errors.push(`hub de découverte ${path}: marqueur absent ${marker}`);
	}
}

const decisionDirectoryPages = new Map([
	['/compresseurs/index.html', ['data-directory-hub="compressors-by-brand"']],
	['/outils-pneumatiques/index.html', ['data-directory-hub="tools-by-usage"']],
	['/marques/index.html', ['data-directory-browser', 'class="directory-pagination"']],
	['/comparatifs/compresseurs-debit-restitue/index.html', ['data-comparison-directory', 'data-directory-hub="fad-by-brand"']],
]);
for (const [path, markers] of decisionDirectoryPages) {
	if (!artifactPaths.has(path)) errors.push(`catalogue décisionnel: page rendue absente ${path}`);
	else {
		const html = await readFile(join(root, path), 'utf8');
		for (const marker of markers) if (!html.includes(marker)) errors.push(`catalogue décisionnel ${path}: marqueur absent ${marker}`);
	}
}

const renderedCatalog = JSON.parse(await readFile(join(root, '/data/catalog.json'), 'utf8'));
const toolDirectoryHtml = await readFile(join(root, '/outils-pneumatiques/index.html'), 'utf8');
for (const usage of toolUsageTaxonomy) {
	const usageTools = (renderedCatalog.tools ?? []).filter((tool) => usage.categoryIds.includes(tool.categoryId));
	const usageCount = usageTools.length;
	if (usageCount === 0) continue;
	const path = `/outils-pneumatiques/usages/${usage.id}/`;
	if (!sitePaths.has(path)) errors.push(`architecture outils: répertoire d’usage absent ${path}`);
	else {
		const html = await readFile(join(root, `${path}index.html`), 'utf8');
		if (!html.includes(`data-tool-usage-hub="${usage.id}"`)) errors.push(`architecture outils: marqueur d’usage absent ${path}`);
	}
	if (!toolDirectoryHtml.includes(`href="${path}"`)) errors.push(`architecture outils: usage non relié depuis le hub ${path}`);
	const pageCount = Math.ceil(usageCount / TOOL_USAGE_PAGE_SIZE);
	for (let page = 1; page <= pageCount; page += 1) {
		const pagePath = page === 1 ? path : `${path}page/${page}/`;
		if (!sitePaths.has(pagePath)) { errors.push(`architecture outils: page absente ${pagePath}`); continue; }
		const html = await readFile(join(root, `${pagePath}index.html`), 'utf8');
		for (const item of usageTools.slice((page - 1) * TOOL_USAGE_PAGE_SIZE, page * TOOL_USAGE_PAGE_SIZE)) {
			if (!html.includes(`href="/outils-pneumatiques/${item.slug}/"`)) errors.push(`architecture outils: référence absente de ${pagePath}: ${item.id}`);
		}
		if (page < pageCount && !html.includes(`href="${path}page/${page + 1}/"`)) errors.push(`architecture outils: page suivante inaccessible depuis ${pagePath}`);
	}

}

const fadDirectoryHtml = await readFile(join(root, '/comparatifs/compresseurs-debit-restitue/index.html'), 'utf8');
const compressorBrands = [...new Set((renderedCatalog.compressors ?? []).map((compressor) => compressor.brand))];
for (const brand of compressorBrands) {
	const path = `/comparatifs/compresseurs-debit-restitue/marque/${brandSlug(brand)}/`;
	if (!sitePaths.has(path)) errors.push(`architecture FAD: tableau de marque absent ${path}`);
	else {
		const html = await readFile(join(root, `${path}index.html`), 'utf8');
		if (!html.includes(`data-fad-brand-directory="${brandSlug(brand)}"`)) errors.push(`architecture FAD: marqueur de tableau absent ${path}`);
	}
	if (!fadDirectoryHtml.includes(`href="${path}"`)) errors.push(`architecture FAD: marque non reliée depuis le hub ${path}`);
	const brandItems = renderedCatalog.compressors.filter((item) => item.brand === brand);
	const documented = [...brandItems.filter((item) => item.fadCurve.length > 0), ...brandItems.filter((item) => item.fadCurve.length === 0)];
	const pageCount = Math.max(1, Math.ceil(documented.length / FAD_COMPARISON_PAGE_SIZE));
	for (let page = 1; page <= pageCount; page += 1) {
		const pagePath = page === 1 ? path : `${path}page/${page}/`;
		if (!sitePaths.has(pagePath)) { errors.push(`architecture FAD: page absente ${pagePath}`); continue; }
		const html = await readFile(join(root, `${pagePath}index.html`), 'utf8');
		for (const item of documented.slice((page - 1) * FAD_COMPARISON_PAGE_SIZE, page * FAD_COMPARISON_PAGE_SIZE)) {
			if (!html.includes(`href="/compresseurs/${item.slug}/"`)) errors.push(`architecture FAD: référence absente de ${pagePath}: ${item.id}`);
		}
		if (page < pageCount && !html.includes(`href="${path}page/${page + 1}/"`)) errors.push(`architecture FAD: page suivante inaccessible depuis ${pagePath}`);
	}
}

// Every article must remain reachable through static library pages, including without JavaScript.
const guideArticles = [];
for (const path of sitePaths) {
	if (!/^\/guides\/[^/]+\/$/.test(path)) continue;
	const html = await readFile(join(root, `${path}index.html`), 'utf8');
	const audiences = html.match(/data-guide-audiences="([^"]+)"/)?.[1];
	const metiers = html.match(/data-guide-metiers="([^"]*)"/)?.[1] ?? '';
	if (audiences) guideArticles.push({ path, audiences: audiences.split(' '), metiers: metiers.split(' ').filter(Boolean) });
}
const guideLibraries = [
	{ basePath: '/guides/', accepts: () => true },
	{ basePath: '/guides/professionnels/', accepts: (guide) => guide.audiences.includes('professionnel') },
	{ basePath: '/guides/particuliers/', accepts: (guide) => guide.audiences.includes('particulier') },
	...tradeGuidePaths.map((metier) => ({ basePath: `/guides/metiers/${metier}/`, accepts: (guide) => guide.metiers.includes(metier) })),
];
for (const { basePath, accepts } of guideLibraries) {
	const expected = new Set(guideArticles.filter(accepts).map((guide) => guide.path));
	const seen = new Set();
	const pageCount = Math.max(1, Math.ceil(expected.size / GUIDE_DIRECTORY_PAGE_SIZE));
	for (let page = 1; page <= pageCount; page += 1) {
		const path = page === 1 ? basePath : `${basePath}page/${page}/`;
		if (!sitePaths.has(path)) { errors.push(`bibliothèque guides: page absente ${path}`); continue; }
		const html = await readFile(join(root, `${path}index.html`), 'utf8');
		const cards = [...html.matchAll(/<article\b[^>]*data-directory-card[^>]*>[\s\S]*?<\/article>/g)];
		const expectedCount = Math.min(GUIDE_DIRECTORY_PAGE_SIZE, expected.size - (page - 1) * GUIDE_DIRECTORY_PAGE_SIZE);
		if (cards.length !== expectedCount) errors.push(`bibliothèque guides: nombre de dossiers incorrect sur ${path}`);
		for (const [card] of cards) {
			const guidePath = card.match(/href="(\/guides\/[^/]+\/)"/)?.[1];
			if (!expected.has(guidePath) || seen.has(guidePath)) errors.push(`bibliothèque guides: dossier inattendu ou dupliqué sur ${path}: ${guidePath}`);
			seen.add(guidePath);
		}
		if (page < pageCount && !html.includes(`href="${basePath}page/${page + 1}/"`)) errors.push(`bibliothèque guides: page suivante inaccessible depuis ${path}`);
	}
	for (const path of expected) if (!seen.has(path)) errors.push(`bibliothèque guides: dossier inaccessible depuis ${basePath}: ${path}`);
	for (const path of sitePaths) {
		if (!path.startsWith(`${basePath}page/`)) continue;
		const pageNumber = Number(path.slice(`${basePath}page/`.length).replace(/\/$/, ''));
		if (!Number.isInteger(pageNumber) || pageNumber < 2 || pageNumber > pageCount) errors.push(`bibliothèque guides: page superflue ${path}`);
	}
}

for (const file of htmlFiles) {
	const html = await readFile(file, 'utf8');
	const label = relative(root, file);
	errors.push(...browserTrackingErrors(html, 'html', label));
	const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
	const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
	const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
	const socialImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
	const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] ?? '';
	const author = html.match(/<meta name="author" content="([^"]+)"/)?.[1];
	const titleSource = html.match(/<meta name="compatair:title-source" content="([^"]+)"/)?.[1];
	const noindex = robots.split(',').map((rule) => rule.trim()).includes('noindex');
	const indexationPath = label === 'index.html' ? '/' : `/${label.replace(/index\.html$/, '')}`;
	if (noindex === indexationAllows(indexationPath)) errors.push(`${label}: directive robots contraire à la politique d’indexation`);
	const canonicalTarget = indexationManifest.canonicalAliases?.[indexationPath];
	if (canonicalTarget && (canonical !== `${siteOrigin}${canonicalTarget}` || sitemapUrls.has(`${siteOrigin}${indexationPath}`) || !html.includes('data-equivalent-answer'))) errors.push(`${label}: regroupement canonique incomplet`);
	const isCompatibilityDetail = label.startsWith('compatibilite/');
	const isGuideArticle = /^guides\/[^/]+\/index\.html$/.test(label) && !['guides/particuliers/index.html', 'guides/professionnels/index.html'].includes(label);
	const isEditorialProductPage = /^(compresseurs|outils-pneumatiques|quel-compresseur-pour)\/[^/]+\/index\.html$/.test(label);
	const staticCompatibilityLimit = maximumStaticCompatibilityResultsBySection.get(label.split('/')[0]);
	for (const match of html.matchAll(/<[^>]*data-static-compatibility-results[^>]*data-result-count="(\d+)"[^>]*>/g)) {
		const resultCount = Number(match[1]);
		if (staticCompatibilityLimit !== undefined && resultCount > staticCompatibilityLimit) errors.push(`${label}: ${resultCount} résultats de compatibilité statiques, plafond ${staticCompatibilityLimit} dépassé`);
	}
	if (label.startsWith('compresseurs/') && label !== 'compresseurs/index.html') {
		const brand = decodeXml(html.match(/data-product-brand="([^"]*)"/)?.[1] ?? '');
		const model = decodeXml(html.match(/data-product-model="([^"]*)"/)?.[1] ?? '');
		const mpn = decodeXml(html.match(/data-product-mpn="([^"]*)"/)?.[1] ?? '');
		const h1 = decodeXml(extractH1Text(html).trim());
		if (!brand || !model || !h1) errors.push(`${label}: identité produit rendue incomplète`);
		else {
			const identityKey = `${brand.toLocaleLowerCase('fr-FR')}\u0000${model.toLocaleLowerCase('fr-FR')}`;
			const siblings = compressorIdentityPages.get(identityKey) ?? [];
			for (const sibling of siblings) {
				if (sibling.h1 === h1) errors.push(`${label}: H1 identique à ${sibling.label} pour ${brand} ${model}${mpn && sibling.mpn && mpn !== sibling.mpn ? ' malgré des MPN distincts' : ' sans variante rendue distincte'}`);
			}
			siblings.push({ label, h1, mpn });
			compressorIdentityPages.set(identityKey, siblings);
		}
	}
		if (/^(compresseurs|outils-pneumatiques)\/[^/]+\/index\.html$/.test(label)) {
			if (!html.includes('data-product-answer')) errors.push(`${label}: synthèse produit answer-first absente`);
			if (!html.includes('data-product-decision-hero')) errors.push(`${label}: héros décisionnel produit absent`);
			if (!html.includes('data-product-decision')) errors.push(`${label}: réponse produit immédiate absente`);
			const productBrand = decodeXml(html.match(/data-product-brand="([^"]+)"/)?.[1] ?? '');
			const expectedBrandPath = productBrand ? `/marques/${brandSlug(productBrand)}/` : '';
			if (!expectedBrandPath || !html.includes(`data-product-brand-link href="${expectedBrandPath}"`)) errors.push(`${label}: lien vers la page marque absent`);
		}
	if (/^compresseurs\/[^/]+\/index\.html$/.test(label) && !html.includes('data-static-compatibility-results')) errors.push(`${label}: compteur de résultats statiques requis par le smoke live absent`);
	if (/^quel-compresseur-pour\/[^/]+\/index\.html$/.test(label) && !html.includes('data-use-decision-page')) errors.push(`${label}: page d’usage décisionnelle absente`);
	if (html.includes('data-search-index=')) errors.push(`${label}: index de recherche dupliqué dans le HTML`);
	if (html.includes('href="/compatibilite/')) errors.push(`${label}: lien vers une page de couple statique interdite`);
	if (html.includes(deprecatedPublicContactEmail)) errors.push(`${label}: ancienne adresse de contact publique interdite`);
	if (requiredPublicContactPages.has(label) && !html.includes(publicContactEmail)) errors.push(`${label}: adresse de contact publique absente ou incorrecte`);
	for (const wording of forbiddenPublicWording) if (html.includes(wording)) errors.push(`${label}: formulation interne interdite « ${wording} »`);
	for (const href of glossaryLinkRequirements.get(label) ?? []) if (!html.includes(`href="${href}"`)) errors.push(`${label}: lien de glossaire requis absent ${href}`);
	if (isCompatibilityDetail && !noindex) errors.push(`${label}: un couple produit-outil doit rester noindex`);
	if (isEditorialProductPage && titleSource !== 'editorial') errors.push(`${label}: titre SEO éditorial requis`);
	if (isGuideArticle) {
		const reviewStatus = html.match(/data-review-status="([^"]+)"/)?.[1];
		if (!['internal', 'external'].includes(reviewStatus)) errors.push(`${label}: statut de revue éditoriale absent ou invalide`);
		if (reviewStatus === 'internal' && !html.includes('sans validation professionnelle externe')) errors.push(`${label}: limite de revue externe absente`);
		if (!html.includes('href="/gouvernance-editoriale/"')) errors.push(`${label}: lien vers le protocole de gouvernance éditoriale absent`);
	}
	if (label === 'professionnels/index.html') {
		if (!html.includes('data-pro-collaboration')) errors.push(`${label}: parcours de collaboration professionnelle absent`);
		if (!html.includes('data-pro-independence') || !html.includes('Les verdicts techniques restent indépendants de toute rémunération')) errors.push(`${label}: frontière d’indépendance professionnelle absente`);
		const widgetTag = html.match(/<script[^>]+src="\/widget\/v1\.1\.0\/compatair-widget\.js"[^>]*>/)?.[0];
		if (!widgetTag) errors.push(`${label}: widget immuable absent`);
		else {
			const integrity = widgetTag.match(/\sintegrity="([^"]+)"/)?.[1];
			if (!integrity || integrity !== professionalWidgetIntegrity) errors.push(`${label}: empreinte SRI du widget absente ou invalide`);
			if (!/\scrossorigin="anonymous"/.test(widgetTag)) errors.push(`${label}: crossorigin anonyme requis pour le widget SRI`);
		}
	}

	if (!title) errors.push(`${label}: title absent`);
	else {
		if (decodeXml(title).length > maximumDocumentTitleLength) errors.push(`${label}: title supérieur à ${maximumDocumentTitleLength} caractères`);
		if (titles.has(title)) errors.push(`${label}: title dupliqué avec ${titles.get(title)}`);
		else titles.set(title, label);
	}
	if (!description) errors.push(`${label}: description absente`);
	else if (descriptions.has(description)) errors.push(`${label}: description dupliquée avec ${descriptions.get(description)}`);
	else descriptions.set(description, label);
	const expectedSearchMetadata = searchOpportunityMetadata.get(label);
	if (expectedSearchMetadata) {
		if (decodeXml(title ?? '') !== expectedSearchMetadata.title) errors.push(`${label}: title de l’opportunité Search Console inattendu`);
		if (decodeXml(description ?? '') !== expectedSearchMetadata.description) errors.push(`${label}: description de l’opportunité Search Console inattendue`);
	}
	if ((html.match(/<h1(?:\s|>)/g) ?? []).length !== 1) errors.push(`${label}: un H1 exactement est requis`);
	if (!canonical) errors.push(`${label}: canonical absent`);
	else {
		try {
			const canonicalUrl = new URL(canonical);
			if (canonicalUrl.origin !== siteOrigin || canonicalUrl.search || canonicalUrl.hash) errors.push(`${label}: canonical invalide ${canonical}`);
			if (noindex && sitemapUrls.has(canonical)) errors.push(`${label}: page noindex présente dans le sitemap`);
			if (!noindex && !sitemapUrls.has(canonical)) errors.push(`${label}: page indexable absente du sitemap`);
		} catch { errors.push(`${label}: canonical invalide ${canonical}`); }
	}
	if (!label.startsWith('go/') && author !== 'CompatAir') errors.push(`${label}: auteur global absent ou incohérent`);
	if (!socialImage) errors.push(`${label}: image sociale absente`);
	else {
		try {
			const socialUrl = new URL(socialImage);
			if (socialUrl.origin !== siteOrigin || !socialUrl.pathname.endsWith('.png')) errors.push(`${label}: image sociale invalide ${socialImage}`);
			else if (!artifactPaths.has(socialUrl.pathname)) errors.push(`${label}: fichier d’image sociale absent ${socialUrl.pathname}`);
		} catch { errors.push(`${label}: image sociale invalide ${socialImage}`); }
	}

	const structuredNodes = [];
	for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
		try {
			const parsed = JSON.parse(match[1]);
			if (parsed['@context'] !== 'https://schema.org') errors.push(`${label}: contexte JSON-LD absent ou invalide`);
			structuredNodes.push(...jsonLdNodes(parsed));
		} catch { errors.push(`${label}: JSON-LD invalide`); }
	}
	const requiredDatasetDistributions = datasetDistributionRequirements.get(label);
	if (requiredDatasetDistributions) {
		const dataset = structuredNodes.find((node) => node['@type'] === 'Dataset');
		if (!dataset) errors.push(`${label}: données structurées Dataset absentes`);
		else {
			const distributions = Array.isArray(dataset.distribution) ? dataset.distribution : [];
			for (const path of requiredDatasetDistributions) if (!distributions.some((item) => item['@type'] === 'DataDownload' && item.contentUrl === `${siteOrigin}${path}`)) errors.push(`${label}: distribution Dataset absente ${path}`);
		}
	}
	const breadcrumb = structuredNodes.find((node) => node['@type'] === 'BreadcrumbList');
	if (breadcrumb) {
		const items = breadcrumb.itemListElement;
		const hasExpectedOrigin = (value) => {
			if (typeof value !== 'string') return false;
			try {
				const url = new URL(value);
				return url.origin === siteOrigin && !url.username && !url.password;
			} catch {
				return false;
			}
		};
		if (!Array.isArray(items) || items.some((item, index) => item.position !== index + 1 || !item.name || !hasExpectedOrigin(item.item))) errors.push(`${label}: BreadcrumbList incomplet ou incohérent`);
	}
	if (html.includes('<meta property="og:type" content="article">')) {
		const article = structuredNodes.find((node) => ['Article', 'TechArticle', 'NewsArticle'].includes(node['@type']));
		if (!article) errors.push(`${label}: données Article absentes`);
		else {
			for (const property of ['headline', 'description', 'image', 'datePublished', 'dateModified', 'mainEntityOfPage', 'author', 'publisher']) if (!article[property]) errors.push(`${label}: propriété Article absente ${property}`);
			if (isGuideArticle && html.includes('data-review-status="external"') && !article.reviewedBy?.name) errors.push(`${label}: relecteur externe absent des données Article`);
		}
	}
	for (const product of structuredNodes.filter((node) => node['@type'] === 'Product')) {
		if (!product.offers && !product.review && !product.aggregateRating) errors.push(`${label}: Product non éligible sans offre, avis ou note agrégée`);
	}
	for (const offer of structuredNodes.filter((node) => node['@type'] === 'Offer')) {
		if (offer.price === undefined || !offer.priceCurrency) errors.push(`${label}: Offer sans prix ou devise`);
	}

	const sourcePath = label === 'index.html' ? '/' : `/${label.replace(/index\.html$/, '')}`;
	const sourceUrl = new URL(sourcePath, siteOrigin);
	const isIndexable = !noindex && indexablePaths.has(sourcePath);
	const internalDestinations = new Set();
	// La densité d’un catalogue de marque dépend des liens de son contenu principal.
	// Le plafond bloquant et le contrôle du maillage couvrent toujours toute la page.
	const brandMain = /^\/marques\/[^/]+\/$/.test(sourcePath) ? /<main\b[^>]*>[\s\S]*?<\/main>/i.exec(html) : null;
	const brandContentDestinations = new Set();
	for (const match of html.matchAll(/<a\s+[^>]*href="([^"]+)"/g)) {
		let target;
		try { target = new URL(decodeXml(match[1]), sourceUrl); } catch { continue; }
		if (target.origin !== siteOrigin) continue;
		const targetPath = normalizeInternalDestination(target.pathname);
		if (['/calculateur/', '/graphe-preuve/'].includes(target.pathname) && target.search) errors.push(`${label}: lien de préremplissage bloqué par robots.txt ${match[1]}`);
		if (targetPath === sourcePath) continue;
		internalDestinations.add(targetPath);
		if (brandMain && match.index >= brandMain.index && match.index < brandMain.index + brandMain[0].length) {
			brandContentDestinations.add(targetPath);
		}
		if (isIndexable && incomingIndexableLinks.has(targetPath)) incomingIndexableLinks.set(targetPath, incomingIndexableLinks.get(targetPath) + 1);
	}
	const warningDestinationCount = brandMain ? brandContentDestinations.size : internalDestinations.size;
	if (isIndexable && internalDestinations.size > maximumIndexableInternalDestinations) errors.push(`${label}: ${internalDestinations.size} destinations internes uniques, plafond ${maximumIndexableInternalDestinations} dépassé`);
	else if (isIndexable && warningDestinationCount > maximumIndexableInternalDestinationsBeforeWarning) {
		const scope = brandMain ? ' dans le contenu principal' : '';
		warnings.push(`${label}: ${warningDestinationCount} destinations internes uniques${scope}, seuil d’alerte ${maximumIndexableInternalDestinationsBeforeWarning} dépassé`);
	}

	for (const match of html.matchAll(/<a\s+([^>]*href="(\/go\/[^"]+)"[^>]*)>/g)) {
		const attributes = match[1];
		const target = match[2];
		const offerId = target.match(/^\/go\/([a-z0-9-]{1,100})\/?$/)?.[1];
		if (!offerId || !publishedOfferIds.has(offerId)) errors.push(`${label}: redirection marchande absente du snapshot actif ${target}`);
		const relTokens = new Set((attributes.match(/\brel="([^"]+)"/)?.[1] ?? '').split(/\s+/).filter(Boolean));
		for (const required of ['sponsored', 'nofollow', 'noopener']) if (!relTokens.has(required)) errors.push(`${label}: lien marchand ${target} sans rel=${required}`);
	}
	for (const match of html.matchAll(/(?:href|src)="(\/[^\"]*)"/g)) {
		const value = match[1].split(/[?#]/)[0];
		if (!value || value.startsWith('//') || value.startsWith('/_assets/') || value.startsWith('/images/') || value === '/favicon.svg' || value === '/favicon.ico') continue;
		if (value.startsWith('/go/')) continue;
		const local = value.endsWith('/') ? value : value.match(/\.[a-z0-9]+$/i) ? value : `${value}/`;
		if (!sitePaths.has(local) && !artifactPaths.has(value) && !archivePaths.has(value) && !['/robots.txt', '/sitemap-index.xml', '/.well-known/security.txt'].includes(value)) errors.push(`${label}: lien interne introuvable ${value}`);
	}
	for (const image of extractHtmlImages(html)) {
		if (image.alt === undefined) errors.push(`${label}: image sans alt`);
		if (image.width === undefined || image.height === undefined) errors.push(`${label}: dimensions image absentes`);
		const source = image.source;
		if (source?.startsWith('/images/products/')) {
			if (!artifactPaths.has(source)) errors.push(`${label}: image produit absente de l’artifact ${source}`);
			else {
				let dimensions = productImageDimensionsBySource.get(source);
				if (!dimensions) {
					const bytes = await readFile(join(root, source));
					dimensions = source.endsWith('.svg') ? generatedTechnicalCardDimensions(bytes.toString('utf8')) : readImageDimensions(bytes);
					if (dimensions) productImageDimensionsBySource.set(source, dimensions);
				}
				if (!dimensions) errors.push(`${label}: dimensions du fichier produit illisibles ${source}`);
				else {
					const renderedWidth = Number(image.width);
					const renderedHeight = Number(image.height);
					if (renderedWidth !== dimensions.width || renderedHeight !== dimensions.height) errors.push(`${label}: dimensions HTML ${renderedWidth}x${renderedHeight} différentes du fichier ${source} (${dimensions.width}x${dimensions.height})`);
				}
			}
		}
	}
	const pageScripts = new Set([...html.matchAll(/<script[^>]+src="(\/[^"]+\.js)"/g)].map((match) => match[1]));
	const initialScriptBudget = await scriptClosure(pageScripts, false);
	const onDemandScriptBudget = await scriptClosure(pageScripts, true);
	if (initialScriptBudget.bytes > largestInitialPageScriptBudget.bytes) largestInitialPageScriptBudget = { bytes: initialScriptBudget.bytes, label, modules: initialScriptBudget.modules };
	if (onDemandScriptBudget.bytes > largestOnDemandPageScriptBudget.bytes) largestOnDemandPageScriptBudget = { bytes: onDemandScriptBudget.bytes, label, modules: onDemandScriptBudget.modules };
	if (label === 'calculateur/index.html') calculatorOnDemandScriptBudget = onDemandScriptBudget;
	if (label === 'passeport/index.html') passportInitialScriptBudget = initialScriptBudget;
	if (label === 'passeport/index.html') passportOnDemandScriptBudget = onDemandScriptBudget;
	const initialLimit = label === 'maintenance-preventive/index.html' ? maximumMaintenanceInitialScriptBytesGzip : maximumInitialPageScriptBytesGzip;
	if (initialScriptBudget.bytes > initialLimit) errors.push(`${label}: chargement JavaScript initial ${Math.ceil(initialScriptBudget.bytes / 1024)} Ko gzip sur ${initialScriptBudget.modules} modules, budget ${initialLimit / 1024} Ko dépassé`);
	if (label === 'passeport/index.html' && initialScriptBudget.bytes > maximumPassportInitialScriptBytesGzip) errors.push(`${label}: chargement JavaScript initial ${Math.ceil(initialScriptBudget.bytes / 1024)} Ko gzip, budget Passeport ${maximumPassportInitialScriptBytesGzip / 1024} Ko dépassé`);
	const pageOnDemandLimit = label === 'calculateur/index.html' ? maximumCalculatorOnDemandScriptBytesGzip : versionedDecisionPages.has(label) ? maximumVersionedDecisionScriptBytesGzip : maximumOnDemandPageScriptBytesGzip;
	if (onDemandScriptBudget.bytes > pageOnDemandLimit) errors.push(`${label}: graphe JavaScript total à la demande ${Math.ceil(onDemandScriptBudget.bytes / 1024)} Ko gzip sur ${onDemandScriptBudget.modules} modules, budget ${pageOnDemandLimit / 1024} Ko dépassé`);
}

for (const [path, incoming] of incomingIndexableLinks) if (incoming === 0) errors.push(`maillage interne: page indexable sans lien entrant HTML ${path}`);

for (const sitemapUrl of sitemapUrls) {
	const pathname = new URL(sitemapUrl).pathname;
	if (pathname.startsWith('/compatibilite/')) errors.push(`sitemap: couple produit-outil indexable interdit ${sitemapUrl}`);
	if (pathname.startsWith('/go/')) errors.push(`sitemap: redirection marchande indexable interdite ${sitemapUrl}`);
	if (!sitePaths.has(pathname)) errors.push(`sitemap: URL sans page HTML ${sitemapUrl}`);
}

if (warnings.length) console.warn(`Alertes SEO non bloquantes :\n${warnings.join('\n')}`);
if (errors.length) {
	console.error(errors.join('\n'));
	process.exit(1);
}

console.log(`Audit réussi : ${htmlFiles.length} pages, ${sitemapUrls.size} URL canoniques, ${explorableCompatibilityPairs} combinaisons explorables dont ${fixedFlowCompatibilityPairs} couples fixes calculables à la demande et ${parametricCompatibilityPairs} combinaisons paramétriques, sans page HTML quadratique ; distribution globale non matérialisée, ${socialImageCount} cartes sociales et titres ≤ ${maximumDocumentTitleLength} caractères. Artifact ${Math.ceil(totalArtifactBytes / 1024 / 1024)} Mo dont ${Math.ceil(htmlArtifactBytes / 1024 / 1024)} Mo de HTML, sous les budgets de ${maximumTotalArtifactBytes / 1024 / 1024} et ${maximumHtmlArtifactBytes / 1024 / 1024} Mo ; index de recherche ${Math.ceil(searchIndexBytesGzip / 1024)} Ko gzip. JavaScript initial : plafond général ${maximumInitialPageScriptBytesGzip / 1024} Ko, maintenance ${maximumMaintenanceInitialScriptBytesGzip / 1024} Ko (maximum ${Math.ceil(largestInitialPageScriptBudget.bytes / 1024)} Ko sur ${largestInitialPageScriptBudget.label}, Passeport ${Math.ceil(passportInitialScriptBudget.bytes / 1024)} Ko sous son budget de ${maximumPassportInitialScriptBytesGzip / 1024} Ko) ; à la demande : plafond général ${maximumOnDemandPageScriptBytesGzip / 1024} Ko, parcours versionnés ${maximumVersionedDecisionScriptBytesGzip / 1024} Ko (Calculateur ${Math.ceil(calculatorOnDemandScriptBudget.bytes / 1024)} Ko sous son budget de ${maximumCalculatorOnDemandScriptBytesGzip / 1024} Ko, Passeport ${Math.ceil(passportOnDemandScriptBudget.bytes / 1024)} Ko, maximum global ${Math.ceil(largestOnDemandPageScriptBudget.bytes / 1024)} Ko sur ${largestOnDemandPageScriptBudget.label}) ; catalogue d’exécution ${Math.ceil(runtimeCatalogBytesGzip / 1024)} Ko sous son budget de ${maximumRuntimeCatalogBytesGzip / 1024} Ko. Widget immuable et SRI vérifiés.`);
