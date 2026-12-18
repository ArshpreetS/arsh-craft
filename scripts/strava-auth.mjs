#!/usr/bin/env node
// One-time Strava connection for the portfolio heatmap.
//   1. Create an app at https://www.strava.com/settings/api (Authorization Callback Domain: localhost)
//   2. Put STRAVA_CLIENT_ID and STRAVA_CLIENT_SECRET in .env
//   3. node --env-file=.env scripts/strava-auth.mjs
// Asks Strava for read access to your activities (activity:read: your "Only You" activities stay
// private), then saves STRAVA_REFRESH_TOKEN into .env. The token is never printed.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';

const ENV = new URL('../.env', import.meta.url);
const id = process.env.STRAVA_CLIENT_ID;
const secret = process.env.STRAVA_CLIENT_SECRET;
if (!id || !secret) {
	console.error('Set STRAVA_CLIENT_ID and STRAVA_CLIENT_SECRET in .env first, then run:\n  node --env-file=.env scripts/strava-auth.mjs');
	process.exit(1);
}

const url = new URL('https://www.strava.com/oauth/authorize');
url.search = new URLSearchParams({
	client_id: id,
	response_type: 'code',
	redirect_uri: 'http://localhost/exchange_token',
	approval_prompt: 'force',
	scope: 'read,activity:read',
}).toString();

console.log('\n1. Open this link and click Authorize:\n\n   ' + url + '\n');
console.log('2. Your browser then lands on a page that fails to load (that is expected).');
console.log('   Copy the whole address from the address bar and paste it here.\n');

const rl = createInterface({ input: process.stdin, output: process.stdout });
const pasted = (await rl.question('Address: ')).trim();
rl.close();

let code, scope;
try {
	const u = new URL(pasted);
	code = u.searchParams.get('code');
	scope = u.searchParams.get('scope') ?? '';
} catch {
	code = pasted; // allow pasting just the code
}
if (!code) {
	console.error('No code found in that address. Run the script again.');
	process.exit(1);
}
if (scope && !scope.includes('activity:read')) {
	console.error('Activity access was not granted (tick "View data about your activities"). Run the script again.');
	process.exit(1);
}

const res = await fetch('https://www.strava.com/oauth/token', {
	method: 'POST',
	headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
	body: new URLSearchParams({ client_id: id, client_secret: secret, code, grant_type: 'authorization_code' }),
});
const data = await res.json().catch(() => ({}));
if (!res.ok || !data.refresh_token) {
	console.error(`Strava refused the code (${res.status}). Codes work once and expire quickly: run the script again.`);
	process.exit(1);
}

let env = existsSync(ENV) ? readFileSync(ENV, 'utf8') : '';
const line = `STRAVA_REFRESH_TOKEN=${data.refresh_token}`;
env = /^STRAVA_REFRESH_TOKEN=.*$/m.test(env)
	? env.replace(/^STRAVA_REFRESH_TOKEN=.*$/m, line)
	: env.replace(/\n?$/, '\n') + line + '\n';
writeFileSync(ENV, env);

const who = data.athlete ? ` for ${data.athlete.firstname ?? 'your account'}` : '';
console.log(`\nConnected${who}. STRAVA_REFRESH_TOKEN saved to .env (not shown).`);
if (data.athlete?.id) console.log(`Your Strava profile: https://www.strava.com/athletes/${data.athlete.id}`);
console.log('Rebuild the site to see the heatmap. Add the same three STRAVA_* values to your host when you deploy.');
