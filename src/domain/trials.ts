export type Trial = { tool: string; compressor: string };
const key = 'ca:essais:v1';
export const trialLimit = 12;
const valid = (value: unknown): value is string => typeof value === 'string' && /^[a-z0-9-]{1,160}$/.test(value);

export function readTrials(): Trial[] {
	try {
		const value: unknown = JSON.parse(sessionStorage.getItem(key) ?? '[]');
		if (!Array.isArray(value) || value.length > trialLimit) return [];
		return value.flatMap(item => valid(item?.tool) && valid(item?.compressor) && item.tool !== item.compressor
			? [{ tool: item.tool, compressor: item.compressor }] : []);
	} catch { return []; }
}

export function storeTrials(trials: Trial[]) {
	if (trials.length > trialLimit) return false;
	try {
		if (trials.length) sessionStorage.setItem(key, JSON.stringify(trials));
		else sessionStorage.removeItem(key);
		window.dispatchEvent(new Event('compatair:essais'));
		return true;
	} catch { return false; }
}
