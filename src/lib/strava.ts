// Strava activity for the past year, fetched once at build time.
// Needs STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET and STRAVA_REFRESH_TOKEN (scope activity:read)
// in the build environment; run `node scripts/strava-auth.mjs` once to get the refresh token.
// Secrets are only used here, during the build; the page gets per-day totals and nothing else.
// Privacy: only date, sport type, distance and moving time are read. Never maps, routes,
// coordinates or titles. Any failure returns null and the section hides itself.

export type Sport = { key: string; label: string; emoji: string; distance: boolean };

export type StravaDay = {
	date: string;
	level: 0 | 1 | 2 | 3 | 4;
	minutes: number;
	km: number;
	sport: Sport | null; // the day's main sport (most moving time)
	parts: { sport: Sport; km: number; minutes: number }[];
};

export type StravaActivity = {
	days: StravaDay[];
	activities: number;
	km: number;
	hours: number;
	activeDays: number;
	longestStreak: number;
	sports: Sport[]; // sports that appear this year, most used first
};

type RawActivity = { sport_type?: string; type?: string; start_date_local: string; distance: number; moving_time: number };

// Sports where distance means something; for the rest (badminton, gym…) it's GPS drift, so it's not shown.
const DISTANCE = new Set(['run', 'ride', 'walk', 'hike', 'swim', 'water', 'snow', 'skate']);
const S = (key: string, label: string, emoji: string): Sport => ({ key, label, emoji, distance: DISTANCE.has(key) });
const SPORTS = {
	run: S('run', 'Run', '🏃'),
	ride: S('ride', 'Ride', '🚴'),
	walk: S('walk', 'Walk', '🚶'),
	hike: S('hike', 'Hike', '🥾'),
	swim: S('swim', 'Swim', '🏊'),
	strength: S('strength', 'Strength', '🏋️'),
	yoga: S('yoga', 'Yoga', '🧘'),
	badminton: S('badminton', 'Badminton', '🏸'),
	racket: S('racket', 'Racket sports', '🎾'),
	football: S('football', 'Football', '⚽'),
	water: S('water', 'Paddle & row', '🚣'),
	snow: S('snow', 'Snow', '🎿'),
	climb: S('climb', 'Climb', '🧗'),
	skate: S('skate', 'Skate', '🛹'),
	golf: S('golf', 'Golf', '⛳'),
	other: S('other', 'Workout', '⚡'),
};

// Strava sport_type → family. Anything unlisted falls back to "other".
const FAMILY: Record<string, Sport> = {
	Run: SPORTS.run, TrailRun: SPORTS.run, VirtualRun: SPORTS.run,
	Ride: SPORTS.ride, VirtualRide: SPORTS.ride, MountainBikeRide: SPORTS.ride, GravelRide: SPORTS.ride,
	EBikeRide: SPORTS.ride, EMountainBikeRide: SPORTS.ride, Velomobile: SPORTS.ride, Handcycle: SPORTS.ride,
	Walk: SPORTS.walk, Hike: SPORTS.hike, Swim: SPORTS.swim,
	WeightTraining: SPORTS.strength, Crossfit: SPORTS.strength, HighIntensityIntervalTraining: SPORTS.strength,
	Yoga: SPORTS.yoga, Pilates: SPORTS.yoga,
	Badminton: SPORTS.badminton, Tennis: SPORTS.racket, Squash: SPORTS.racket, TableTennis: SPORTS.racket,
	Pickleball: SPORTS.racket, Racquetball: SPORTS.racket, Soccer: SPORTS.football,
	Rowing: SPORTS.water, VirtualRow: SPORTS.water, Kayaking: SPORTS.water, Canoeing: SPORTS.water,
	StandUpPaddling: SPORTS.water, Surfing: SPORTS.water, Kitesurf: SPORTS.water, Windsurf: SPORTS.water, Sail: SPORTS.water,
	AlpineSki: SPORTS.snow, BackcountrySki: SPORTS.snow, NordicSki: SPORTS.snow, Snowboard: SPORTS.snow, Snowshoe: SPORTS.snow,
	RockClimbing: SPORTS.climb, Skateboard: SPORTS.skate, InlineSkate: SPORTS.skate, IceSkate: SPORTS.skate,
	RollerSki: SPORTS.skate, Golf: SPORTS.golf,
};
// Strava sport types left off the site entirely (not counted in any stat).
export const HIDDEN_SPORTS = new Set(['Walk']);

export const sportFor = (t: string | undefined) => (t && FAMILY[t]) || SPORTS.other;

// Shade by time moving that day (absolute, so a rest week doesn't make an easy day look huge).
export const levelFor = (minutes: number): StravaDay['level'] =>
	minutes <= 0 ? 0 : minutes < 30 ? 1 : minutes < 60 ? 2 : minutes < 120 ? 3 : 4;

const TIMEOUT_MS = 10000;
const TZ = 'Asia/Kolkata'; // decides which day "today" is when the build runs

/** Pure: turn raw Strava activities into a year of days ending on `today` (YYYY-MM-DD). */
export function summarize(raw: RawActivity[], today: string): StravaActivity {
	const end = new Date(`${today}T00:00:00Z`);
	const days: StravaDay[] = [];
	for (let i = 364; i >= 0; i--) {
		const date = new Date(end.getTime() - i * 86400000).toISOString().slice(0, 10);
		days.push({ date, level: 0, minutes: 0, km: 0, sport: null, parts: [] });
	}
	const byDate = new Map(days.map((d) => [d.date, d]));
	const usage = new Map<string, { sport: Sport; minutes: number }>();
	let activities = 0;

	for (const a of raw) {
		// start_date_local is the athlete's wall-clock time, so a 5am run stays on its own day.
		const d = byDate.get(a.start_date_local.slice(0, 10));
		if (!d || HIDDEN_SPORTS.has(a.sport_type ?? a.type ?? '')) continue;
		activities++;
		const sport = sportFor(a.sport_type ?? a.type);
		const minutes = a.moving_time / 60;
		const km = a.distance / 1000;
		const part = d.parts.find((p) => p.sport.key === sport.key);
		if (part) {
			part.km += km;
			part.minutes += minutes;
		} else d.parts.push({ sport, km, minutes });
		d.minutes += minutes;
		d.km += km;
		const u = usage.get(sport.key) ?? { sport, minutes: 0 };
		u.minutes += minutes;
		usage.set(sport.key, u);
	}

	let longest = 0;
	let run = 0;
	for (const d of days) {
		d.parts.sort((a, b) => b.minutes - a.minutes);
		d.sport = d.parts[0]?.sport ?? null;
		d.level = levelFor(d.minutes);
		run = d.parts.length ? run + 1 : 0;
		longest = Math.max(longest, run);
	}

	return {
		days,
		activities,
		km: days.reduce((s, d) => s + d.km, 0),
		hours: days.reduce((s, d) => s + d.minutes, 0) / 60,
		activeDays: days.filter((d) => d.parts.length).length,
		longestStreak: longest,
		sports: [...usage.values()].sort((a, b) => b.minutes - a.minutes).map((u) => u.sport),
	};
}

async function accessToken(id: string, secret: string, refresh: string) {
	const res = await fetch('https://www.strava.com/oauth/token', {
		method: 'POST',
		headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		body: new URLSearchParams({ client_id: id, client_secret: secret, grant_type: 'refresh_token', refresh_token: refresh }),
		signal: AbortSignal.timeout(TIMEOUT_MS),
	});
	if (!res.ok) throw new Error(`token refresh failed (${res.status})`);
	const data = (await res.json()) as { access_token?: string; refresh_token?: string };
	if (!data.access_token) throw new Error('token refresh returned no access token');
	if (data.refresh_token && data.refresh_token !== refresh) {
		// A static build can't save a rotated token. Make it loud so it doesn't fail silently later.
		console.warn('[strava] Strava issued a NEW refresh token. Update STRAVA_REFRESH_TOKEN (run scripts/strava-auth.mjs again).');
	}
	return data.access_token;
}

let cached: Promise<StravaActivity | null> | undefined;

export function getStravaActivity(): Promise<StravaActivity | null> {
	cached ??= (async () => {
		const id = import.meta.env.STRAVA_CLIENT_ID;
		const secret = import.meta.env.STRAVA_CLIENT_SECRET;
		const refresh = import.meta.env.STRAVA_REFRESH_TOKEN;
		if (!id || !secret || !refresh) return null; // not connected yet: section stays hidden
		try {
			const token = await accessToken(id, secret, refresh);
			const today = new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date());
			const after = Math.floor(new Date(`${today}T00:00:00Z`).getTime() / 1000) - 366 * 86400;
			const raw: RawActivity[] = [];
			for (let page = 1; page <= 10; page++) {
				const res = await fetch(
					`https://www.strava.com/api/v3/athlete/activities?after=${after}&per_page=200&page=${page}`,
					{ headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(TIMEOUT_MS) },
				);
				if (!res.ok) throw new Error(`activities request failed (${res.status})`);
				const batch = (await res.json()) as RawActivity[];
				// Keep only the fields the page uses; everything else (maps, coordinates, titles) is dropped here.
				for (const a of batch)
					raw.push({ sport_type: a.sport_type, type: a.type, start_date_local: a.start_date_local, distance: a.distance ?? 0, moving_time: a.moving_time ?? 0 });
				if (batch.length < 200) break;
			}
			return summarize(raw, today);
		} catch (err) {
			console.warn(`[strava] activity unavailable, hiding section: ${(err as Error).message}`);
			return null;
		}
	})();
	return cached;
}
