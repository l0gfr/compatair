import type { Compressor, ToolProfile } from '../domain/catalog';
import { checkProducts, relatedProducts } from '../domain/quick-catalog';
import { activities, basis, describePair, example, ratedFlow, sampleMachines } from '../domain/quick-check';
import { readTrials, storeTrials, trialLimit } from '../domain/trials';
import { attachSearch, homeDestination, searchForm } from './quick-search';
import {
	button, calculator, category, comparisonCard, el, explanation, icon, link, need, part, path,
	photo, sheet, signal, slot, title, trail, type Product, type Selection,
} from './quick-view';

const start = document.querySelector<HTMLElement>('[data-start]')!;
const screen = document.querySelector<HTMLElement>('[data-screen]')!;
const resources = document.querySelector<HTMLElement>('[data-home-resources]')!;
const region = document.querySelector<HTMLElement>('[data-announce]')!;
const announce = (value: string) => { region.textContent = value; };
const homeTitle = document.title;
let current: AbortController | undefined;

function show(...content: HTMLElement[]) {
	screen.replaceChildren(...content);
	const heading = screen.querySelector('h1');
	if (heading) {
		document.title = heading.textContent + ' | CompatAir';
		heading.tabIndex = -1;
		heading.focus({ preventScroll: true });
	}
}

function scanner(selection: Selection) {
	const params = new URLSearchParams();
	if (selection.outil) params.set('outil', selection.outil);
	if (selection.compresseur) params.set('compresseur', selection.compresseur);
	return '/scanner/' + (params.size ? '#' + params : '');
}

function duo(tool?: ToolProfile, machine?: Compressor) {
	const selection = { outil: tool?.id, compresseur: machine?.id };
	const complete = tool && machine;
	const next = complete ? path('resultat', selection) : path('choisir', { ...selection, type: tool ? 'compressor' : 'tool' });
	const actions = el('div', 'duo-alt');
	if (tool) actions.append(link(path('solutions', selection), 'text', 'Je cherche un compresseur', icon('arrow')));
	actions.append(link(scanner(selection), 'scan', icon('scan'), 'Scanner une étiquette'), link(calculator(selection), 'text', 'Calculateur avancé', icon('arrow')));
	show(el('section', 'duo',
		el('h1', '', 'Ces deux modèles ', el('em', '', 'vont-ils ensemble ?')),
		el('p', '', 'Vérifiez si le compresseur peut alimenter l’outil en continu.'),
		el('div', 'slots', slot(true, selection, tool), slot(false, selection, machine), el('span', 'pairmark', icon('plus', 25))),
		el('div', 'duo-actions', link(next, 'primary', complete ? 'Vérifier la compatibilité' : tool ? 'Choisir mon compresseur' : 'Choisir mon outil', icon('arrow')),
			link('/', 'text', 'Recommencer')), actions));
}

function chooser(params: URLSearchParams, abort: AbortSignal, tool?: ToolProfile, machine?: Compressor) {
	const choosingTool = params.get('type') !== 'compressor';
	const comparing = params.get('mode') === 'comparer';
	const editing = params.get('mode') === 'resultat';
	const selection = { outil: tool?.id, compresseur: machine?.id };
	const activity = choosingTool && activities.find(a => a.key === params.get('activite'));
	const chosen = choosingTool ? machine : tool;
	const ids = params.get('ids')?.split(',') ?? [];
	const index = Number(params.get('index') ?? ids.length);
	const destination = (item: Product) => {
		const next = { ...selection, [choosingTool ? 'outil' : 'compresseur']: item.id };
		if (!comparing) return path(editing && next.outil && next.compresseur ? 'resultat' : 'duo', next);
		const changed = [...ids];
		if (!choosingTool) {
			const duplicate = ids.indexOf(item.id);
			if (duplicate !== -1 && index < ids.length) changed[duplicate] = ids[index];
			changed[index] = item.id;
		}
		return path('comparer', { outil: next.outil, ids: [...new Set(changed)].join(','), manuel: choosingTool ? undefined : '1' });
	};
	const back = comparing && tool ? path('comparer', { outil: tool.id, ids: ids.join(',') })
		: tool || machine ? path(editing ? 'resultat' : 'duo', selection) : '/';
	const prompt = activity ? activity.question : !choosingTool ? 'Quel est votre compresseur ?'
		: comparing ? 'Quel outil voulez-vous alimenter ?' : 'Quel outil utilisez-vous ?';
	const box = el('section', '', el('h1', '', prompt));
	const aside = el('aside', 'asidetip');
	if (chosen) {
		box.append(el('div', 'mobile-prior', part(chosen, path('duo', selection), true)));
		aside.append(el('h2', '', choosingTool ? 'Votre compresseur' : 'Votre outil'),
			part(chosen, path('duo', selection)), el('p', '', 'demandModel' in chosen ? need(chosen) : 'Choisissez l’outil à vérifier avec ce modèle.'), el('hr'));
	}
	if (tool && !choosingTool && !comparing) {
		box.append(link(path('solutions', selection), 'seek', 'Je cherche un compresseur compatible', icon('arrow')));
	}
	if (comparing && choosingTool) box.append(link('/comparateur/', 'seek', 'Comparer sans choisir d’outil', icon('arrow')));
	const { form, list, input } = searchForm(choosingTool ? 'Ex. TC-PE 150 ou 4133330' : 'Ex. TE-AC 430/90/10 ou 4010800');
	const scan = () => link(scanner(selection), 'scan', icon('scan'), 'Scanner la plaque');
	aside.append(el('h3', '', 'Où trouver la référence ?'), el('p', '', 'Sur la plaque ou l’étiquette, cherchez la marque et le code du modèle. Vous pouvez aussi saisir le numéro sous le code-barres.'), scan());
	const help = el('div', 'guide-link', link(choosingTool ? '/outils-pneumatiques/' : '/compresseurs/', 'text', 'Parcourir toutes les fiches', icon('arrow')),
		link(calculator(selection), 'text', 'Saisir mes propres valeurs', icon('arrow')));
	if (activity) box.append(link(`/guides/${activity.guide}/`, 'seek', 'Pas encore d’outil ? Voir le guide', icon('arrow')));
	const hint = activity ? link(path('choisir', { ...selection, type: 'tool' }), 'text', 'Tous les outils', icon('bad', 14)) : el('span', '', 'Exemples de modèles');
	box.append(form, el('div', 'context', hint, scan()), list, help);
	show(trail(back), el('div', 'chooser', box, aside));
	const run = attachSearch(form, list, { type: choosingTool ? 'tool' : 'compressor', signal: abort, destination, announce });
	if (!activity) input.addEventListener('input', () => { hint.textContent = 'Résultats'; });
	if (activity) {
		input.value = activity.label;
		input.addEventListener('focus', () => input.select(), { once: true });
		run();
	} else {
		const examples = choosingTool ? activities.map(a => a.id) : sampleMachines;
		const cancel = new AbortController();
		input.addEventListener('input', () => cancel.abort(), { once: true });
		const signal = AbortSignal.any([abort, cancel.signal]);
		void checkProducts(examples, undefined, signal).then(({ ordered }) => {
			if (!signal.aborted) list.replaceChildren(...ordered.map(item => link(destination(item), 'option', photo(item),
				el('span', '', el('small', '', category(item)), el('b', '', title(item)), el('small', 'ref', item.mpn ? 'Réf. ' + item.mpn : item.id)), icon('right'))));
		}).catch(() => { if (!signal.aborted) hint.textContent = 'Rechercher par référence'; });
	}
}

function result(tool: ToolProfile, machine: Compressor) {
	const pair = { outil: tool.id, compresseur: machine.id };
	const status = describePair(tool, machine);
	const trials = readTrials();
	const saved = trials.find(t => t.tool === tool.id && t.compressor === machine.id);
	const message = el('p', 'notice');
	message.hidden = true;
	message.setAttribute('role', 'status');
	const save = button('text save', () => {
		const next = saved ? trials.filter(t => t !== saved) : [{ tool: tool.id, compressor: machine.id }, ...trials];
		if (storeTrials(next)) {
			result(tool, machine);
			screen.querySelector<HTMLButtonElement>('.save')?.focus({ preventScroll: true });
			announce(saved ? 'Essai retiré.' : 'Essai enregistré dans cet onglet.');
		} else {
			message.hidden = false;
			message.textContent = next.length > trialLimit ? 'Mes essais est plein. Retirez un duo pour en ajouter un autre.' : 'Cet onglet ne permet pas l’enregistrement.';
		}
	}, icon(saved ? 'ok' : 'bookmark'), saved ? 'Enregistré' : 'Enregistrer');
	save.setAttribute('aria-pressed', String(Boolean(saved)));
	if (saved) save.setAttribute('aria-label', 'Enregistré, retirer de mes essais');
	const edit = (type: string) => path('choisir', { ...pair, type, mode: 'resultat' });
	const demo = new URLSearchParams(location.hash.split('?')[1]).get('exemple') === '1' && tool.id === example.tool && machine.id === example.compressor;
	const compare = path('comparer', { outil: tool.id, ids: demo ? sampleMachines.join(',') : machine.id });
	const canSuggest = status.result.verdict !== 'continuous' && status.result.averageDemandLpm !== undefined;
	const primary = status.result.averageDemandLpm === undefined
		? link(calculator(pair), 'primary wide', 'Préciser mon usage', icon('arrow'))
		: canSuggest ? link(path('solutions', pair), 'primary wide', 'Chercher un modèle compatible', icon('arrow'))
		: link(compare, 'primary wide', 'Comparer les modèles', icon('arrow'));
	const left = el('div', 'result-left',
		el('div', 'section-top', el('h2', '', 'Votre matériel'), save), message,
		part(tool, edit('tool')), part(machine, edit('compressor')), primary,
		status.result.averageDemandLpm === undefined ? link(sheet(tool), 'adjust', 'Consulter la fiche de l’outil', icon('arrow'))
			: link(calculator(pair), 'adjust', 'Ajuster la durée ou ajouter un outil', icon('arrow')));
	if (canSuggest || status.result.averageDemandLpm === undefined) left.append(link(compare, 'adjust', 'Comparer les modèles', icon('arrow')));
	show(trail(path('duo', pair)), el('section', `answer ${status.tone}`,
		el('span', 'signal', icon(status.tone, 32)), el('div', '', el('h1', '', status.heading), el('p', '', status.explanation))),
		el('div', 'result-grid', left, explanation(tool, machine, status)));
}

function same(tool: ToolProfile, change: string) {
	return el('div', 'same', part(tool, change, true), el('p', '', need(tool)));
}

function solutions(tool: ToolProfile, machines: Compressor[], selection: Selection) {
	const options = machines.filter(machine => describePair(tool, machine).result.verdict === 'continuous');
	const list = el('div', 'candidates');
	for (const machine of options) {
		const status = describePair(tool, machine);
		list.append(link(path('resultat', { outil: tool.id, compresseur: machine.id }), 'choice', photo(machine),
			el('span', '', signal(status), el('strong', '', title(machine)), el('small', '', ratedFlow(status.result) + ' · ' + (tool.demandModel === 'fixed-flow' ? basis(status.result, tool.workingPressureBar.typical) : category(machine)))), icon('right')));
	}
	const compare = path('comparer', { outil: tool.id, ids: options.slice(0, 3).map(item => item.id).join(',') });
	if (!options.length) list.append(el('p', 'notice', 'Aucun modèle confirmé pour un usage continu. Précisez votre rythme de travail ou vérifiez les données qui manquent sur la fiche.'),
		link(calculator(selection), 'text', 'Préciser mon usage', icon('arrow')), link(sheet(tool), 'text catalog-link', 'Consulter la fiche de l’outil', icon('arrow')));
	show(trail(path(selection.compresseur ? 'resultat' : 'duo', selection)), el('section', 'fitting',
		el('h1', '', 'Quel compresseur ', el('em', '', 'pour cet outil ?')),
		same(tool, path('choisir', { type: 'tool' })),
		el('div', 'section-top', el('h2', '', 'Pour travailler en continu'), link(compare, 'text', 'Comparer', icon('arrow'))), list,
		link(path('choisir', { outil: tool.id, type: 'compressor' }), 'text catalog-link', 'Vérifier un autre modèle', icon('arrow'))));
}

function comparison(tool: ToolProfile, machines: Compressor[]) {
	const ids = machines.map(item => item.id).join(',');
	const args = { mode: 'comparer', outil: tool.id, ids };
	const change = (i: number) => path('choisir', { ...args, type: 'compressor', index: String(i) });
	const activity = activities.find(a => tool.category.toLowerCase().includes(a.label.toLowerCase()));
	const heading = activity ? el('h1', '', 'Comparer pour ', el('em', '', activity.title.toLocaleLowerCase('fr-FR'))) : el('h1', '', 'Comparer les compresseurs');
	const cards = el('div', 'comparisons');
	const rows = el('div', 'mobile-comparison');
	machines.forEach((machine, i) => {
		const { card, row } = comparisonCard(tool, machine, change(i));
		cards.append(card);
		rows.append(row);
	});
	const add = () => link(change(machines.length), 'empty-slot', icon('plus', 26), 'Ajouter un compresseur');
	if (machines.length < 3) { cards.append(add()); rows.append(add()); }
	const first = { outil: tool.id, compresseur: machines[0]?.id };
	const back = path(machines.length ? 'resultat' : 'duo', first);
	const more = el('div', 'extra-actions', link('/comparateur/' + (machines.length > 1 ? '#ids=' + ids : ''), 'text', 'Comparer les fiches techniques', icon('arrow')),
		link(path('solutions', { outil: tool.id }), 'text', 'Chercher des modèles compatibles', icon('arrow')));
	show(trail(back), el('section', 'comparison', heading, same(tool, path('choisir', { ...args, type: 'tool' })), cards, rows, more));
}

async function trials(abort: AbortSignal) {
	const entries = readTrials();
	const content = el('section', 'comparison', el('h1', '', 'Mes ', el('em', '', 'essais')),
		el('p', 'notice', 'Enregistrés dans cet onglet. Chaque duo est recalculé avec le catalogue actuel.'));
	if (!entries.length) content.append(el('p', 'notice', 'Aucun essai enregistré. Ouvrez un résultat puis choisissez « Enregistrer ».'));
	const list = el('div', '');
	content.append(list, link(path('duo'), 'primary catalog-link', 'Vérifier un duo', icon('arrow')));
	show(trail('/'), content);
	if (!entries.length) return;
	list.textContent = 'Lecture des références…';
	// A discontinued reference must not prevent removing a saved pair.
	const data = await checkProducts(entries.flatMap(t => [t.tool, t.compressor]), undefined, abort).catch(() => undefined);
	if (abort.aborted) return;
	list.replaceChildren();
	if (!data) list.append(el('p', 'notice', 'Certaines fiches sont indisponibles. Vous pouvez encore ouvrir ou retirer chaque duo.'));
	for (const entry of entries) {
		const tool = data?.tools.find(t => t.id === entry.tool);
		const machine = data?.compressors.find(c => c.id === entry.compressor);
		const pair = { outil: entry.tool, compresseur: entry.compressor };
		const open = link(path('resultat', pair), 'text');
		if (tool && machine) open.append(photo(tool), photo(machine), el('span', '', title(tool) + ' + ' + title(machine), signal(describePair(tool, machine))));
		else open.append(entry.tool + ' + ' + entry.compressor);
		const remove = button('text', () => {
			if (storeTrials(entries.filter(t => t !== entry))) void trials(abort);
			else announce('Suppression indisponible.');
		}, 'Retirer', icon('bad', 15));
		list.append(el('div', 'trial', open, remove));
	}
}

function validId(id: string) { return /^[a-z0-9-]{1,160}$/.test(id); }

async function navigate() {
	const initial = !current;
	current?.abort();
	current = new AbortController();
	const abort = current.signal;
	const [route, query] = location.hash.slice(1).split('?', 2);
	const active = ['duo', 'choisir', 'resultat', 'comparer', 'solutions', 'essais'].includes(route);
	start.hidden = resources.hidden = active;
	screen.hidden = !active;
	screen.replaceChildren();
	announce('');
	document.title = homeTitle;
	document.querySelectorAll('[data-verify-link]').forEach(a => a.classList.toggle('active', route !== 'comparer' && route !== 'essais'));
	document.querySelectorAll('[data-compare-link]').forEach(a => a.classList.toggle('active', route === 'comparer'));
	if (!active) {
		const input = start.querySelector('input')!;
		if (!initial && !location.hash) input.value = '';
		const search = attachSearch(start.querySelector('form')!, start.querySelector('#quick-matches')!, { signal: abort, announce, destination: homeDestination });
		// A model may already have been typed while the search module was loading.
		if (initial && input.value.trim().length >= 2) search();
		return;
	}
	window.scrollTo({ top: 0, behavior: 'instant' });
	screen.append(el('p', 'notice', 'Lecture des fiches…'));
	try {
		if (route === 'essais') return await trials(abort);
		const params = new URLSearchParams(query);
		const outil = params.get('outil') || undefined;
		const compresseur = params.get('compresseur') || undefined;
		const selection = { outil, compresseur };
		const selected = params.get('ids')?.split(',') ?? [];
		const index = Number(params.get('index') ?? 0);
		const ids = [outil, compresseur, ...selected].filter((id): id is string => !!id);
		if (selected.length > 3 || !selected.every(validId) || !ids.every(validId) || new Set(ids).size !== ids.length ||
			!Number.isInteger(index) || index < 0 || index > 2 || index > selected.length) throw new Error('Sélection invalide.');
		const data = ids.length ? await checkProducts(ids, undefined, abort) : undefined;
		if (abort.aborted) return;
		const tool = data?.tools.find(p => p.id === outil);
		const machine = data?.compressors.find(p => p.id === compresseur);
		const models = data?.compressors.filter(p => selected.includes(p.id)) ?? [];
		if ((outil && !tool) || (compresseur && !machine) || models.length !== selected.length) throw new Error('Type de matériel incorrect.');
		if (route === 'duo') return duo(tool, machine);
		if (route === 'choisir') return chooser(params, abort, tool, machine);
		if (route === 'comparer' && !tool) {
			params.set('type', 'tool');
			params.set('mode', 'comparer');
			return chooser(params, abort);
		}
		if (!tool || !data) return duo(tool, machine);
		if (route === 'resultat') return machine ? result(tool, machine) : duo(tool);
		if (route === 'solutions') {
			const choices = await relatedProducts(tool.id, data.catalogVersion, abort);
			if (!abort.aborted) solutions(tool, choices, selection);
			return;
		}
		if (models.length < 3 && !params.has('manuel')) {
			// A manual comparison remains usable if the optional suggestions fail.
			const candidates = await relatedProducts(tool.id, data.catalogVersion, abort).catch(() => []);
			if (abort.aborted) return;
			for (const c of candidates) {
				if (models.length === 3) break;
				if (!selected.includes(c.id) && describePair(tool, c).result.verdict === 'continuous') models.push(c);
			}
		}
		comparison(tool, models);
	} catch {
		if (abort.aborted) return;
		show(trail('/'), el('h1', '', 'Vérification indisponible.'),
			el('p', 'notice', 'Une référence manque ou le catalogue est indisponible. Vérifiez le lien ou choisissez un autre modèle.'),
			el('div', 'extra-actions', button('primary', () => void navigate(), 'Réessayer'), link(path('duo'), 'text', 'Choisir mon matériel', icon('arrow'))));
	}
}

window.addEventListener('hashchange', () => void navigate());
void navigate();
