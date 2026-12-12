import { suggestProducts } from '../domain/catalog-client';
import { button, category, el, icon, link, path, photo, title, type Product } from './quick-view';

type Options = {
	type?: 'tool' | 'compressor';
	signal: AbortSignal;
	destination: (item: Product) => string;
	announce: (value: string) => void;
};

export function attachSearch(form: HTMLFormElement, list: HTMLElement, options: Options) {
	const input = form.querySelector('input')!;
	const dropdown = !options.type;
	let pending: AbortController | undefined;
	let timer = 0;
	function stop() {
		clearTimeout(timer);
		pending?.abort();
		list.removeAttribute('aria-busy');
	}
	function close() {
		stop();
		list.hidden = true;
		list.replaceChildren();
	}

	async function search(cursor?: string) {
		stop();
		const query = input.value.trim();
		const controller = new AbortController();
		pending = controller;
		const signal = AbortSignal.any([options.signal, controller.signal]);
		if (signal.aborted) return;
		list.hidden = false;
		if (query.length < 2) {
			list.replaceChildren(el('p', 'notice', 'Entrez au moins deux caractères.'));
			return;
		}
		list.setAttribute('aria-busy', 'true');
		if (!cursor) list.replaceChildren(el('p', 'notice', 'Recherche en cours…'));
		try {
			const compressor = !options.type && /^compresseurs?(?:\s|$)/i.test(query);
			const term = compressor ? query.replace(/^compresseurs?\s*/i, '') : query;
			const { hits, nextCursor } = await suggestProducts(term, compressor ? 'compressor' : options.type, signal, cursor);
			if (signal.aborted) return;
			const rows = hits.map(item => {
				const details = el('span', '', el('small', '', category(item)), el('b', '', title(item)));
				if (item.mpn) details.append(el('small', 'ref', 'Réf. ' + item.mpn));
				return link(options.destination(item), 'option', photo(item), details, icon('right', 16));
			});
			list.replaceChildren(...rows);
			list.scrollTop = 0;
			if (cursor && rows[0]) rows[0].focus();
			if (!hits.length) {
				list.append(el('div', 'no-match',
					el('p', '', 'Aucun modèle trouvé. Essayez la marque ou la référence inscrite sur la plaque.'),
					link('/scanner/', 'text', icon('scan'), 'Scanner la plaque'), link('/calculateur/', 'text', 'Saisir mes valeurs', icon('arrow'))));
			}
			if (cursor || nextCursor) {
				const more = el('div', 'more');
				if (cursor) more.append(button('text', () => void search(), 'Premiers résultats'));
				if (nextCursor) more.append(button('text', () => void search(nextCursor), 'Voir la suite', icon('arrow')));
				list.append(more);
			}
			options.announce(hits.length ? `${hits.length} modèles affichés.${nextCursor ? ' Autres résultats disponibles.' : ''}` : 'Aucun modèle trouvé.');
		} catch {
			if (signal.aborted) return;
			list.replaceChildren(el('div', 'no-match', el('p', '', 'Recherche indisponible. Vérifiez votre connexion ou rechargez le catalogue.'),
				button('text', () => void search(), 'Réessayer'), link(options.type === 'compressor' ? '/compresseurs/' : '/outils-pneumatiques/', 'text', 'Parcourir les fiches')));
			options.announce('Recherche indisponible.');
		} finally {
			if (!signal.aborted) list.removeAttribute('aria-busy');
		}
	}

	const listeners = { signal: options.signal };
	input.addEventListener('input', () => {
		close();
		if (input.value.trim().length >= 2) timer = window.setTimeout(() => void search(), 230);
	}, listeners);
	form.addEventListener('submit', event => {
		event.preventDefault();
		const first = list.querySelector<HTMLAnchorElement>('.option');
		if (first && list.querySelectorAll('.option').length === 1 && !list.hidden) first.click();
		else if (first && !list.hidden) first.focus();
		else if (!input.value.trim() && dropdown) location.hash = 'duo';
		else void search();
	}, listeners);
	const onKey = (event: KeyboardEvent) => {
		if (event.key === 'Escape' && dropdown) { close(); input.focus(); }
		if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
		const links = [...list.querySelectorAll<HTMLElement>('a,button')];
		if (!links.length) return;
		event.preventDefault();
		const index = links.indexOf(document.activeElement as HTMLElement);
		(links[index + (event.key === 'ArrowDown' ? 1 : -1)] ?? input).focus();
	};
	form.addEventListener('keydown', onKey, listeners);
	if (!dropdown) list.addEventListener('keydown', onKey, listeners);
	if (dropdown) {
		document.addEventListener('pointerdown', event => {
			if (event.target instanceof Node && !form.contains(event.target)) close();
		}, listeners);
		form.addEventListener('focusout', event => {
			if (event.relatedTarget instanceof Node && !form.contains(event.relatedTarget)) close();
		}, listeners);
		input.addEventListener('focus', () => {
			if (input.value.trim().length >= 2 && list.hidden) void search();
		}, listeners);
	}
	options.signal.addEventListener('abort', close, { once: true });
	return () => void search();
}

export function searchForm(hint: string) {
	const input = el('input');
	input.type = 'search';
	input.autocomplete = 'off';
	input.maxLength = 160;
	input.placeholder = hint;
	input.setAttribute('aria-label', 'Chercher par marque, modèle ou référence');
	const submit = el('button', 'send', icon('arrow', 23));
	submit.type = 'submit';
	submit.setAttribute('aria-label', 'Rechercher');
	const form = el('form', 'searchbox list-search', icon('search', 22), input, submit);
	const list = el('div', 'option-list');
	return { form, list, input };
}

export const homeDestination = (item: Product) => path('duo', { ['demandModel' in item ? 'outil' : 'compresseur']: item.id });
