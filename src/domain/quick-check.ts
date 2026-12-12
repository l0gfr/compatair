import type { Compressor, ToolProfile } from './catalog';
import { evaluateCompatibility, type CompatibilityResult } from './compatibility';

export const example = { tool: 'einhell-tc-pe-150', compressor: 'einhell-te-ac-430-90-10' };
export const sampleMachines = [example.compressor, 'einhell-tc-ac-190-24-8', 'einhell-tc-ac-420-50-10-v'];
export const activities = [
	{ key: 'poncer', title: 'Poncer', label: 'Ponceuse', question: 'Quelle ponceuse utilisez-vous ?', id: example.tool, guide: 'compresseur-pour-ponceuse-pneumatique' },
	{ key: 'peindre', title: 'Peindre', label: 'Pistolet à peinture', question: 'Quel pistolet utilisez-vous ?', id: 'metabo-fsp-600-hvlp', guide: 'compresseur-pour-pistolet-peinture-hvlp' },
	{ key: 'devisser', title: 'Dévisser', label: 'Clé à chocs', question: 'Quelle clé à chocs utilisez-vous ?', id: 'einhell-tc-pw-340', guide: 'compresseur-pour-cle-a-chocs-pneumatique' },
	{ key: 'souffler', title: 'Souffler', label: 'Soufflette', question: 'Quelle soufflette utilisez-vous ?', id: 'metabo-bp-10', guide: 'soufflette-garage-securite-bruit-consommation' },
];

export const number = (value: number) => value.toLocaleString('fr-FR', { maximumFractionDigits: 5 });
export const flow = (value: number) => `${number(value)} L/min`;
// Round only the displayed interpolation. Never round an input to the verdict.
const estimate = (value: number) => value < 0.1 ? flow(value) : flow(Math.round(value * 10) / 10);
export const pressure = (value: number) => `${number(value)} bar`;

export function ratedFlow(result: CompatibilityResult) {
	if (result.availableFadLpm === undefined) return 'Débit inconnu';
	const qualifier = result.availableFadBasis === 'interpolated' ? '≈ ' : result.availableFadBasis === 'higher-pressure-bound' ? '≥ ' : '';
	return qualifier + (result.availableFadBasis === 'interpolated' ? estimate(result.availableFadLpm) : flow(result.availableFadLpm));
}

export function basis(result: CompatibilityResult, bar: number) {
	if (result.availableFadBasis === 'higher-pressure-bound' && result.availableFadReferencePressureBar !== undefined) {
		return `Borne prudente, mesurée à ${pressure(result.availableFadReferencePressureBar)}`;
	}
	return result.availableFadBasis === 'interpolated' ? `Interpolation à ${pressure(bar)}` : `Débit documenté à ${pressure(bar)}`;
}

export function describePair(tool: ToolProfile, compressor: Compressor) {
	const result = evaluateCompatibility(compressor, tool);
	const { verdict, limitingFactor, availableFadLpm, averageDemandLpm } = result;
	const status = (tone: 'ok' | 'bad' | 'wait', heading: string, label: string, explanation: string) =>
		({ result, tone, heading, label, explanation });

	if (tool.demandModel !== 'fixed-flow' || tool.airflowBasis || averageDemandLpm === undefined) {
		const heading = tool.demandModel === 'per-action' ? 'À quelle cadence ?'
			: 'Consommation à confirmer.';
		return status('wait', heading, 'À préciser', result.warnings[0]);
	}

	const bar = tool.workingPressureBar.typical;
	const name = tool.categoryId.startsWith('ponceuse-') ? 'La ponceuse'
		: tool.categoryId.startsWith('pistolet-peinture') ? 'Le pistolet'
		: tool.categoryId === 'soufflette' ? 'La soufflette'
		: tool.categoryId === 'cle-a-chocs' ? 'La clé à chocs' : 'L’outil';
	const demand = `${name} demande ${flow(averageDemandLpm)} à ${pressure(bar)}.`;
	if (verdict === 'continuous') {
		const supply = ratedFlow(result).replace('≈ ', 'environ ').replace('≥ ', 'au moins ');
		return status('ok', 'Oui, en continu.', 'Compatible', `${demand} Le compresseur fournit ${supply}.`);
	}
	if (verdict === 'incompatible') {
		if (limitingFactor === 'pressure') {
			return status('bad', 'Pression insuffisante.', 'Pression insuffisante', `${demand} Le compresseur est limité à ${pressure(compressor.maxPressureBar)}.`);
		}
		if (limitingFactor === 'flow' && availableFadLpm !== undefined) {
			return status('bad', 'Non, pas en continu.', 'Débit insuffisant', `${demand} Il manque ${result.availableFadBasis === 'interpolated' ? 'environ ' : ''}${result.availableFadBasis === 'interpolated' ? estimate(averageDemandLpm - availableFadLpm) : flow(averageDemandLpm - availableFadLpm)}.`);
		}
		return status('bad', 'Non, pas en continu.', 'Pauses nécessaires', `${demand} Le compresseur doit faire des pauses et ne peut pas maintenir ce débit.`);
	}
	if (verdict === 'intermittent') return status('wait', 'Avec des pauses.', 'Intermittent', result.warnings.at(-1) ?? demand);
	if (availableFadLpm !== undefined && availableFadLpm >= averageDemandLpm && compressor.dutyCycle === undefined) {
		return status('wait', 'Durée à confirmer.', 'À confirmer', 'Le débit suffit. Il manque le cycle de service pour savoir combien de temps le compresseur peut tourner sans pause.');
	}
	return status('wait', 'Débit à confirmer.', 'À confirmer', `${demand} ${result.warnings.at(-1) ?? 'Le débit restitué à cette pression reste à vérifier.'}`);
}

export type PairStatus = ReturnType<typeof describePair>;
