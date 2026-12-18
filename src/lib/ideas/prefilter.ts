// Cheap checks that run before any paid model call. Pure functions, no I/O.

export const MIN_LEN = 8;
export const MAX_LEN = 140;

export type Prefilter = { ok: true; text: string } | { ok: false; error: string };

const URL_RE = /(https?:\/\/|www\.)|\b[a-z0-9-]+\.(com|net|org|io|ai|dev|app|xyz|me|co|in|ly|gg|link|site|online|ru|cn)\b/i;
const EMAIL_RE = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const PHONE_RE = /(\d[\s().-]*){7,}/;
const HANDLE_RE = /(^|\s)@[a-z0-9_]{2,}/i;
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/;

export function normalize(raw: string): string {
	return raw.normalize('NFKC').replace(/\s+/g, ' ').trim();
}

export function prefilter(raw: unknown): Prefilter {
	if (typeof raw !== 'string') return { ok: false, error: 'Type an idea first.' };
	if (CONTROL_RE.test(raw)) return { ok: false, error: 'That text has hidden characters in it.' };
	const text = normalize(raw);
	if (text.length < MIN_LEN) return { ok: false, error: 'A few more words, please.' };
	if (text.length > MAX_LEN) return { ok: false, error: `Keep it under ${MAX_LEN} characters.` };
	if (/[<>{}]/.test(text)) return { ok: false, error: 'Plain words only, no code.' };
	if (URL_RE.test(text)) return { ok: false, error: 'No links, please. Just the idea.' };
	if (EMAIL_RE.test(text)) return { ok: false, error: 'No email addresses on the wall.' };
	if (PHONE_RE.test(text)) return { ok: false, error: 'No phone numbers on the wall.' };
	if (HANDLE_RE.test(text)) return { ok: false, error: 'No @handles, please. Ideas only.' };
	return { ok: true, text };
}

/** Case/spacing/punctuation-insensitive key for duplicate detection. */
export function dedupeKey(text: string): string {
	return normalize(text).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
}
