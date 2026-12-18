// HTTP handlers for /api/ideas, written against injected dependencies so they can be tested.

import { prefilter } from './prefilter.js';
import type { ModerationResult } from './moderate.js';
import { isDuplicate, pin, publicView, WallConflictError, type WallStore } from './wall.js';

export type Deps = {
	store: WallStore;
	moderate: ((text: string) => Promise<ModerationResult>) | null; // null = no API key configured
	now?: () => number;
	log?: (event: string, data?: Record<string, unknown>) => void;
};

const WINDOW_MS = 10 * 60_000;
const PER_IP = 3; // pins attempts per IP per window
const GLOBAL = 40; // model calls per window per running instance

const json = (status: number, body: unknown, extra: Record<string, string> = {}) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
	});

export function createHandlers(deps: Deps) {
	const now = deps.now ?? Date.now;
	const log = deps.log ?? (() => {});
	const hits = new Map<string, number[]>();
	let globalHits: number[] = [];

	function limited(ip: string): boolean {
		const t = now();
		const recent = (hits.get(ip) ?? []).filter((x) => t - x < WINDOW_MS);
		globalHits = globalHits.filter((x) => t - x < WINDOW_MS);
		if (recent.length >= PER_IP || globalHits.length >= GLOBAL) {
			hits.set(ip, recent);
			return true;
		}
		recent.push(t);
		globalHits.push(t);
		hits.set(ip, recent);
		if (hits.size > 5000) hits.clear();
		return false;
	}

	async function GET(): Promise<Response> {
		try {
			const { doc } = await deps.store.read();
			return json(200, { ...publicView(doc), open: deps.moderate !== null }, {
				'cache-control': 'public, max-age=0, s-maxage=10, stale-while-revalidate=60',
			});
		} catch (error) {
			log('wall_read_failed', { error: String(error) });
			return json(503, { error: 'The wall is taking a nap. Try again soon.' });
		}
	}

	async function POST(request: Request): Promise<Response> {
		const origin = request.headers.get('origin');
		if (origin !== null) {
			let sameSite = false;
			try {
				sameSite = new URL(origin).host === new URL(request.url).host;
			} catch {
				sameSite = false; // e.g. "Origin: null" from sandboxed frames
			}
			if (!sameSite) return json(403, { error: 'Pin ideas from the site itself.' });
		}
		if (!deps.moderate) return json(503, { error: "Pinning isn't switched on yet. Check back soon!" });

		const raw = await request.text();
		if (raw.length > 2048) return json(413, { error: 'That is a very long idea.' });
		let body: { text?: unknown } = {};
		try {
			body = JSON.parse(raw);
		} catch {
			return json(400, { error: 'Type an idea first.' });
		}

		const checked = prefilter(body.text);
		if ('error' in checked) return json(422, { error: checked.error });

		const ip = (request.headers.get('x-forwarded-for') ?? request.headers.get('x-real-ip') ?? 'unknown').split(',')[0].trim();
		if (limited(ip)) return json(429, { error: 'Easy there, idea machine. Try again in a few minutes.' });

		try {
			const { doc } = await deps.store.read();
			if (isDuplicate(doc, checked.text)) return json(409, { error: "Great minds! That one's already on the wall." });
		} catch (error) {
			log('wall_read_failed', { error: String(error) });
			return json(503, { error: 'The wall is taking a nap. Try again soon.' });
		}

		const verdict = await deps.moderate(checked.text);
		log('moderation', { allow: verdict.allow, reason: verdict.reason });
		if (!verdict.allow) {
			return json(422, { error: "The bouncer said no to that one. Try a different idea?" });
		}

		try {
			const idea = await pin(deps.store, checked.text, new Date(now()));
			if (!idea) return json(409, { error: "Great minds! That one's already on the wall." });
			return json(201, { idea });
		} catch (error) {
			log('wall_write_failed', { error: String(error), conflict: error instanceof WallConflictError });
			return json(503, { error: "Couldn't pin it just now. Try again in a moment." });
		}
	}

	return { GET, POST };
}
