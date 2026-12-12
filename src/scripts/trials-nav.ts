import { readTrials } from '../domain/trials';

function updateTrialCount() {
	const badge = document.querySelector<HTMLElement>('[data-trial-count]');
	if (!badge) return;
	const count = readTrials().length;
	badge.hidden = !count;
	badge.textContent = String(count);
	badge.parentElement?.setAttribute('aria-label', count ? `Mes essais (${count})` : 'Mes essais');
}

updateTrialCount();
window.addEventListener('compatair:essais', updateTrialCount);
window.addEventListener('pageshow', updateTrialCount);
document.querySelectorAll<HTMLAnchorElement>('[data-compare-link]').forEach(link => { link.href = '/#comparer'; });
document.querySelectorAll<HTMLDetailsElement>('.site-header details').forEach(menu => {
	menu.addEventListener('click', event => {
		if (event.target instanceof Element && event.target.closest('a')) menu.open = false;
	});
});
