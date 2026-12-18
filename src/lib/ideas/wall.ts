// The idea wall: one JSON document of approved ideas, plus the pin flow around it.
// Storage is injected so tests can use an in-memory store; production uses Vercel Blob.

import { dedupeKey } from './prefilter.js';

export type Idea = { id: string; n: number; text: string; pinnedAt: string };
export type WallDoc = { version: 1; count: number; ideas: Idea[] };

export const MAX_STORED = 200;
export const SHOWN = 6;

export class WallConflictError extends Error {}

export interface WallStore {
	/** Current document and a version tag (null when the wall doesn't exist yet). */
	read(): Promise<{ doc: WallDoc; tag: string | null }>;
	/** Write only if the stored version still equals `tag`; else throw WallConflictError. */
	write(doc: WallDoc, tag: string | null): Promise<void>;
}

export const emptyWall = (): WallDoc => ({ version: 1, count: 0, ideas: [] });

export function parseWall(raw: unknown): WallDoc {
	const doc = raw as Partial<WallDoc> | null;
	if (!doc || !Array.isArray(doc.ideas)) return emptyWall();
	const ideas = doc.ideas.filter(
		(i): i is Idea => !!i && typeof i.text === 'string' && typeof i.id === 'string' && typeof i.n === 'number',
	);
	return { version: 1, count: typeof doc.count === 'number' ? doc.count : ideas.length, ideas };
}

/** What visitors get: newest first, capped. */
export function publicView(doc: WallDoc) {
	return { count: doc.count, ideas: doc.ideas.slice(0, SHOWN) };
}

export function isDuplicate(doc: WallDoc, text: string): boolean {
	const key = dedupeKey(text);
	return doc.ideas.some((i) => dedupeKey(i.text) === key);
}

/** Add an approved idea, retrying on concurrent writes. Returns the stored idea, or null if it became a duplicate. */
export async function pin(store: WallStore, text: string, now = new Date(), attempts = 4): Promise<Idea | null> {
	for (let i = 0; i < attempts; i++) {
		const { doc, tag } = await store.read();
		if (isDuplicate(doc, text)) return null;
		const idea: Idea = {
			id: `${now.getTime().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
			n: doc.count + 1,
			text,
			pinnedAt: now.toISOString(),
		};
		const next: WallDoc = { version: 1, count: doc.count + 1, ideas: [idea, ...doc.ideas].slice(0, MAX_STORED) };
		try {
			await store.write(next, tag);
			return idea;
		} catch (error) {
			if (!(error instanceof WallConflictError)) throw error;
		}
	}
	throw new WallConflictError('wall busy');
}
