interface ProductionType {
	name: string;
	data: (number | null)[];
}

interface EnergyChartsResponse {
	unix_seconds: number[];
	production_types: ProductionType[];
}

export interface EcoData {
	share: number;
	timestamp: number;
	source: "Fraunhofer ISE · Energy-Charts";
}

export const ECO_DARK_THRESHOLD = 50;

const URL = "https://api.energy-charts.info/public_power?country=de";
const TTL_MS = 5 * 60 * 1000;
const FETCH_TIMEOUT_MS = 3500;

const RENEWABLE_TYPES = new Set([
	"Wind offshore",
	"Wind onshore",
	"Solar",
	"Hydro Run-of-River",
	"Hydro water reservoir",
	"Biomass",
	"Geothermal",
	"Renewable share of waste",
]);

const FOSSIL_OR_NUCLEAR_TYPES = new Set([
	"Fossil hard coal",
	"Fossil brown coal / lignite",
	"Fossil gas",
	"Fossil oil",
	"Nuclear",
	"Others",
	"Non-renewable share of waste",
	"Waste",
	"Cross border electricity trading",
]);

let cache: { data: EcoData; expires: number } | null = null;

export async function getEcoShare(): Promise<EcoData | null> {
	const now = Date.now();
	if (cache && cache.expires > now) return cache.data;

	try {
		console.log(`[eco] fetching ${URL}`);
		const res = await fetch(URL, {
			signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
		});
		if (!res.ok) {
			console.warn(`[eco] HTTP ${res.status} from energy-charts`);
			return null;
		}
		const json = (await res.json()) as EnergyChartsResponse;

		const timestamps = json.unix_seconds ?? [];
		if (timestamps.length === 0) return null;

		const lastIdx = timestamps.length - 1;
		const sliceAt = lastIdx;
		const sliceTs = timestamps[sliceAt];

		let renewable = 0;
		let nonRenewable = 0;
		const breakdown: Record<string, number> = {};

		for (const type of json.production_types) {
			const value = type.data[sliceAt];
			if (value == null || Number.isNaN(value)) continue;
			breakdown[type.name] = value;
			if (RENEWABLE_TYPES.has(type.name) && value > 0) {
				renewable += value;
			} else if (FOSSIL_OR_NUCLEAR_TYPES.has(type.name) && value > 0) {
				nonRenewable += value;
			}
		}

		const total = renewable + nonRenewable;
		if (total <= 0) return null;
		const share = Math.round((renewable / total) * 100);

		console.log(
			`[eco] @${new Date((sliceTs ?? 0) * 1000).toISOString()} renewable=${renewable.toFixed(0)}MW non=${nonRenewable.toFixed(0)}MW share=${share}%`,
		);
		console.log("[eco] breakdown:", breakdown);

		const data: EcoData = {
			share,
			timestamp: (sliceTs ?? 0) * 1000,
			source: "Fraunhofer ISE · Energy-Charts",
		};
		cache = { data, expires: now + TTL_MS };
		return data;
	} catch (err) {
		console.warn("[eco] fetch failed:", err);
		return null;
	}
}
