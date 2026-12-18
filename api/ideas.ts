// Vercel function: GET /api/ideas (the wall) and POST /api/ideas (pin a new idea).
// Env: ANTHROPIC_API_KEY (safety check) and a connected Vercel Blob store (BLOB_READ_WRITE_TOKEN or OIDC).
// Without ANTHROPIC_API_KEY the wall is read-only.

import Anthropic from '@anthropic-ai/sdk';
import { blobStore } from '../src/lib/ideas/blob-store.js';
import { createHandlers } from '../src/lib/ideas/handler.js';
import { moderateIdea } from '../src/lib/ideas/moderate.js';

const client = process.env.ANTHROPIC_API_KEY ? new Anthropic() : null;

const handlers = createHandlers({
	store: blobStore,
	moderate: client ? (text) => moderateIdea(text, client) : null,
	log: (event, data) => console.log(JSON.stringify({ event, ...data })),
});

export const GET = handlers.GET;
export const POST = handlers.POST;
