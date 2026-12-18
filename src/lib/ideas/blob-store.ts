// WallStore backed by one private JSON file in Vercel Blob, with ETag-guarded writes.

import { BlobPreconditionFailedError, get, put } from '@vercel/blob';
import { emptyWall, parseWall, WallConflictError, type WallStore } from './wall.js';

export const WALL_PATH = 'idea-wall/ideas.json';

export const blobStore: WallStore = {
	async read() {
		const result = await get(WALL_PATH, { access: 'private', useCache: false });
		if (!result || result.statusCode !== 200) return { doc: emptyWall(), tag: null };
		const text = await new Response(result.stream).text();
		let raw: unknown = null;
		try {
			raw = JSON.parse(text);
		} catch {
			raw = null;
		}
		return { doc: parseWall(raw), tag: result.blob.etag };
	},
	async write(doc, tag) {
		try {
			await put(WALL_PATH, JSON.stringify(doc, null, '\t'), {
				access: 'private',
				addRandomSuffix: false,
				contentType: 'application/json',
				cacheControlMaxAge: 60,
				...(tag ? { ifMatch: tag } : { allowOverwrite: false }),
			});
		} catch (error) {
			if (error instanceof BlobPreconditionFailedError) throw new WallConflictError('etag mismatch');
			// A first write racing another first write: the blob now exists.
			if (!tag && error instanceof Error && /already exists/i.test(error.message)) throw new WallConflictError('created concurrently');
			throw error;
		}
	},
};
