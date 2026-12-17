// Vercel serverless function: GET /api/now-playing
// Returns the latest scrobble from Last.fm (YouTube Music → Last.fm via a scrobbler app).
// Needs env vars LASTFM_API_KEY and LASTFM_USERNAME (set them in Vercel project settings).
// The key stays on the server; the browser only ever sees the track info below.

export type NowPlaying = {
	playing: boolean;
	title: string;
	artist: string;
	album?: string;
	image?: string;
	url?: string;
	playedAt?: number; // unix ms, only when not playing
};

// Last.fm's grey "no artwork" star placeholder.
const PLACEHOLDER = '2a96cbd8b46e442fc41c2b86b821562f';

type LastfmTrack = {
	name: string;
	url?: string;
	artist?: { '#text'?: string; name?: string };
	album?: { '#text'?: string };
	image?: { '#text': string; size: string }[];
	date?: { uts: string };
	'@attr'?: { nowplaying?: string };
};

export function toNowPlaying(track: LastfmTrack | undefined): NowPlaying | null {
	if (!track?.name) return null;
	const img = track.image?.find((i) => i.size === 'extralarge')?.['#text'] || track.image?.at(-1)?.['#text'];
	const playing = track['@attr']?.nowplaying === 'true';
	return {
		playing,
		title: track.name,
		artist: track.artist?.['#text'] || track.artist?.name || '',
		album: track.album?.['#text'] || undefined,
		image: img && !img.includes(PLACEHOLDER) ? img.replace(/^http:/, 'https:') : undefined,
		url: track.url,
		playedAt: !playing && track.date ? Number(track.date.uts) * 1000 : undefined,
	};
}

const json = (body: unknown, status = 200, cache = 's-maxage=30, stale-while-revalidate=120') =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache },
	});

export async function GET(): Promise<Response> {
	const key = process.env.LASTFM_API_KEY;
	const user = process.env.LASTFM_USERNAME;
	if (!key || !user) return json({ error: 'not configured' }, 503, 'no-store');

	const url = new URL('https://ws.audioscrobbler.com/2.0/');
	url.search = new URLSearchParams({ method: 'user.getrecenttracks', user, api_key: key, format: 'json', limit: '1' }).toString();

	try {
		const res = await fetch(url, { signal: AbortSignal.timeout(6000), headers: { 'user-agent': 'portfolio-now-playing' } });
		if (!res.ok) return json({ error: `last.fm ${res.status}` }, 502, 'no-store');
		const data = (await res.json()) as { recenttracks?: { track?: LastfmTrack[] | LastfmTrack } };
		const t = data.recenttracks?.track;
		const track = Array.isArray(t) ? t[0] : t;
		const now = toNowPlaying(track);
		return now ? json(now) : json({ error: 'no tracks' }, 404, 's-maxage=60');
	} catch {
		return json({ error: 'last.fm unreachable' }, 502, 'no-store');
	}
}
