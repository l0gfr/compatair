import type { Compressor, ToolProfile } from '../domain/catalog';
import { basis, describePair, flow, number, pressure, ratedFlow, type PairStatus } from '../domain/quick-check';

export type Product = ToolProfile | Compressor;
export type Selection = { outil?: string; compresseur?: string };
type Route = 'duo' | 'resultat' | 'choisir' | 'solutions' | 'comparer' | 'essais';

export function path(route: Route, args: Record<string, string | undefined> = {}) {
	const params = new URLSearchParams();
	for (const [key, value] of Object.entries(args)) if (value) params.set(key, value);
	return `/#${route}${params.size ? '?' + params : ''}`;
}

export function calculator({ outil, compresseur }: Selection) {
	const params = new URLSearchParams();
	if (outil) params.set('outil', outil);
	if (compresseur) params.set('compresseur', compresseur);
	return '/calculateur/' + (params.size ? '#' + params : '');
}

type Child = string | Node;
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, css = '', ...children: Child[]) {
	const node = document.createElement(tag);
	if (css) node.className = css;
	node.append(...children);
	return node;
}

const paths = {
	arrow: 'M4 12h16m-7-7 7 7-7 7',
	back: 'M20 12H4m7-7-7 7 7 7',
	down: 'm6 9 6 6 6-6',
	right: 'm9 6 6 6-6 6',
	plus: 'M4 12h16M12 4v16',
	pen: 'M4 16 17 3Q18 2 19 3L21 5Q22 6 21 7L8 20 3 21 4 16ZM15 5 19 9',
	bookmark: 'M5 5Q5 3 7 3H17Q19 3 19 5V21L12 16L5 21Z',
	ok: 'M4 12 9 17 20 6',
	bad: 'M5 5 19 19M5 19 19 5',
	wait: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3L12 14M12 17v.2',
	restart: 'M3 4v6h6M3 10a9 9 0 1 1 0 5',
	scan: 'M3 8V5Q3 3 5 3H8M16 3H19Q21 3 21 5V8M21 16V19Q21 21 19 21H16M8 21H5Q3 21 3 19V16M2 12H22',
	search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
	file: 'M5 2h10l4 4v16H5ZM14 2v6h5M9 12h6M9 16h6',
	info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5M12 7v.2',
};

export function icon(name: keyof typeof paths, size = 18) {
	const ns = 'http://www.w3.org/2000/svg';
	const svg = document.createElementNS(ns, 'svg');
	for (const [key, value] of Object.entries({
		width: String(size), height: String(size), viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
		'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true',
	})) svg.setAttribute(key, value);
	const shape = document.createElementNS(ns, 'path');
	shape.setAttribute('d', paths[name]);
	svg.append(shape);
	return svg;
}

export function link(href: string, css: string, ...children: Child[]) {
	const node = el('a', css, ...children);
	node.href = href;
	return node;
}

export function button(css: string, callback: () => void, ...children: Child[]) {
	const node = el('button', css, ...children);
	node.type = 'button';
	node.addEventListener('click', callback);
	return node;
}

export const title = (p: Product) => `${p.brand} ${p.model}`;
export const category = (p: Product) => 'category' in p ? p.category
	: p.tankLiters ? `Compresseur ${number(p.tankLiters)} L` : 'Compresseur';
export const cycle = (c: Compressor) => c.dutyCycle === undefined ? 'Cycle de service inconnu' : `Cycle de service ${number(c.dutyCycle * 100)} %`;
export const sheet = (p: Product) => `/${'demandModel' in p ? 'outils-pneumatiques' : 'compresseurs'}/${p.slug}/`;

export function photo(item: Product) {
	const img = el('img', 'product');
	img.src = item.image.src;
	img.alt = '';
	return img;
}

export function part(item: Product, href: string, compact = false) {
	const row = link(href, 'part' + (compact ? ' compact' : ''), photo(item),
		el('span', '', el('small', '', category(item)), el('b', '', title(item))), icon('pen', 16));
	row.setAttribute('aria-label', `Changer de modèle, ${title(item)}`);
	return row;
}

export function trail(back: string) {
	return el('div', 'trail', link(back, 'text', icon('back'), 'Retour'), link('/', 'muted', 'Recommencer', icon('restart')));
}

export function slot(tool: boolean, selection: Selection, item?: Product) {
	const label = tool ? 'Mon outil' : 'Mon compresseur';
	const href = path('choisir', { ...selection, type: tool ? 'tool' : 'compressor' });
	return link(href, item ? 'slot filled' : 'slot',
		el('span', 'slot-head', label, icon(item ? 'pen' : 'plus')),
		el('span', 'slot-main', item ? photo(item) : icon('plus', 43)),
		el('span', 'slot-name', item ? title(item) : tool ? 'Choisir un outil' : 'Choisir un compresseur'),
		el('small', '', item ? category(item) : 'Par marque, modèle ou référence'));
}

export function signal(status: PairStatus) {
	return el('span', `status ${status.tone}`, icon(status.tone, 16), status.label);
}

export function need(tool: ToolProfile) {
	if (tool.demandModel === 'per-action') return `${number(tool.airPerActionLiters)} L par ${tool.actionLabel}`;
	if (tool.demandModel === 'variable-volume') return 'Le débit par minute reste à préciser';
	if (tool.airflowBasis) return 'Consommation en charge à confirmer';
	return `Besoin continu de ${flow(tool.airflowLpm.typical)} à ${pressure(tool.workingPressureBar.typical)}`;
}

function bar(label: string, amount: number, max: number, value: string, detail: string, supply = false) {
	const progress = el('progress', 'rail');
	progress.max = max;
	progress.value = amount;
	progress.setAttribute('aria-hidden', 'true');
	return el('div', supply ? 'bar supply' : 'bar', el('div', '', label, el('strong', '', value)), progress, el('small', '', detail));
}

export function explanation(tool: ToolProfile, machine: Compressor, { result }: PairStatus) {
	const chart = el('section', 'chart', el('h2', '', 'L’air nécessaire et l’air fourni'));
	const { averageDemandLpm: required, availableFadLpm: available, requiredFadLpm: target } = result;
	if (tool.demandModel === 'fixed-flow' && required !== undefined) {
		const max = Math.max(required, available ?? 0) * 1.045;
		const barValue = tool.workingPressureBar.typical;
		chart.append(bar('Besoin de l’outil', required, max, flow(required), `En continu à ${pressure(barValue)}`));
		if (available !== undefined) chart.append(bar('Débit du compresseur', available, max, ratedFlow(result), basis(result, barValue), true));
		else chart.append(el('p', 'notice', `Débit restitué non vérifiable à ${pressure(barValue)}.`));
		if (target !== undefined) chart.append(el('div', 'reserve', icon('info'),
			el('span', '', 'Avec la réserve de 25 % proposée par CompatAir, visez ', el('b', '', flow(target)), '.',
				result.verdict === 'continuous' && available !== undefined && available < target ? ' Ce modèle ne couvre pas toute la réserve.' : '')));
	} else {
		chart.append(el('p', 'notice', need(tool)), link(calculator({ outil: tool.id, compresseur: machine.id }), 'text', 'Préciser mon usage', icon('arrow')));
	}

	const body = el('div', 'proof-body',
		el('p', '', required === undefined ? 'Le besoin en continu ne peut pas être établi avec les données publiées.' : 'Un outil utilisé en continu pendant 30 min, sans perte de pression ajoutée. Seul le débit restitué compte. Le volume de la cuve et le débit aspiré ne le remplacent pas.'),
		el('p', '', `${cycle(machine)}.${machine.maxPressureBasis === 'selected-working-pressure-ceiling' ? ' Point documenté' : ' Pression maximale'} à ${pressure(machine.maxPressureBar)}.`));
	if (tool.demandModel === 'fixed-flow' && result.availableFadBasis === 'interpolated') {
		const points = [...machine.fadCurve].sort((a, b) => a.pressureBar - b.pressureBar);
		const upper = points.findIndex(p => p.pressureBar > tool.workingPressureBar.typical);
		if (upper > 0) body.append(el('p', '', 'Interpolation linéaire entre ' + points.slice(upper - 1, upper + 1)
			.map(p => `${flow(p.litersPerMinute)} à ${pressure(p.pressureBar)}`).join(' et ') + '.'));
	}
	for (const warning of result.warnings) body.append(el('p', '', warning));
	for (const product of [tool, machine]) {
		const sources = el('div', '', link(sheet(product), 'text', 'Fiche ' + title(product), icon('arrow', 15)));
		for (const evidence of product.evidence) {
			const source = link(evidence.sourceUrl, 'text', `${evidence.sourceLabel} · ${evidence.retrievedAt} ↗`);
			source.rel = 'noopener noreferrer';
			source.target = '_blank';
			sources.append(source);
		}
		body.append(sources);
	}
	body.append(link('/methodologie/', 'text', 'Méthode de calcul', icon('arrow', 15)));
	return el('div', 'result-right', chart, el('details', 'proof',
		el('summary', '', el('span', '', icon('file'), 'Calcul et sources'), icon('down')), body));
}

export function comparisonCard(tool: ToolProfile, machine: Compressor, replace: string) {
	const status = describePair(tool, machine);
	const { result } = status;
	const href = path('resultat', { outil: tool.id, compresseur: machine.id });
	const detail = result.availableFadLpm !== undefined && tool.demandModel === 'fixed-flow'
		? basis(result, tool.workingPressureBar.typical) : 'À la pression de travail';
	const change = link(replace, 'change', icon('pen'));
	change.setAttribute('aria-label', 'Changer ' + title(machine));
	const card = el('article', 'compare-piece', el('div', 'piece-top', signal(status), change), photo(machine),
		el('h2', '', title(machine)), el('div', 'diff', 'Débit restitué', el('b', '', ratedFlow(result))), el('small', '', detail),
		el('div', 'diff', 'Cycle de service', el('b', '', machine.dutyCycle === undefined ? 'Inconnu' : number(machine.dutyCycle * 100) + ' %')),
		el('small', '', category(machine)), link(href, 'outline wide', 'Voir le résultat', icon('arrow')));
	const row = el('article', '', el('div', '', signal(status), link(replace, 'change-short', icon('pen', 15), 'Changer')),
		link(href, 'short-open', photo(machine), el('span', '', el('b', '', title(machine)),
			el('small', '', ratedFlow(result) + ' · ' + detail), el('small', '', cycle(machine))), icon('right', 16)));
	return { card, row };
}
