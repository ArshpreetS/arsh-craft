// GitHub data fetched once at build time. No token needed: the contribution calendar
// comes from GitHub's public contributions page, repos from the public REST API.
// Set GITHUB_TOKEN in the build environment to raise the REST rate limit (optional).
// Any failure returns null and the section hides itself instead of showing broken data.

export type Day = { date: string; level: 0 | 1 | 2 | 3 | 4; count: number; newRepos: string[] };

export type GitHubActivity = {
	user: string;
	days: Day[];
	total: number;
	activeDays: number;
	longestStreak: number;
	currentStreak: number;
	busiest: { date: string; count: number } | null;
	publicRepos: number | null;
	followers: number | null;
};

const TIMEOUT_MS = 8000;

async function get(url: string, json = false) {
	const headers: Record<string, string> = { 'User-Agent': 'portfolio-build' };
	if (json) headers.Accept = 'application/vnd.github+json';
	if (json && import.meta.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${import.meta.env.GITHUB_TOKEN}`;
	const res = await fetch(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
	if (!res.ok) throw new Error(`${url} → ${res.status}`);
	return json ? res.json() : res.text();
}

function parseCalendar(html: string): Day[] {
	const cells = new Map<string, { date: string; level: Day['level'] }>();
	for (const m of html.matchAll(/<td[^>]*?data-date="([\d-]+)"[^>]*>/g)) {
		const tag = m[0];
		const id = tag.match(/id="([^"]+)"/)?.[1];
		const level = Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0) as Day['level'];
		if (id) cells.set(id, { date: m[1], level });
	}
	const counts = new Map<string, number>();
	for (const m of html.matchAll(/<tool-tip[^>]*?for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
		const n = m[2].match(/^([\d,]+) contribution/);
		counts.set(m[1], n ? Number(n[1].replace(/,/g, '')) : 0);
	}
	return [...cells.entries()]
		.map(([id, c]) => ({ ...c, count: counts.get(id) ?? 0, newRepos: [] as string[] }))
		.sort((a, b) => a.date.localeCompare(b.date));
}

function streaks(days: Day[]) {
	let longest = 0;
	let run = 0;
	for (const d of days) {
		run = d.count > 0 ? run + 1 : 0;
		longest = Math.max(longest, run);
	}
	// Current streak: count back from today, allowing today to be empty so far.
	let current = 0;
	for (let i = days.length - 1; i >= 0; i--) {
		if (days[i].count > 0) current++;
		else if (i === days.length - 1) continue;
		else break;
	}
	return { longest, current };
}

let cached: Promise<GitHubActivity | null> | undefined;

export function getGitHubActivity(user: string): Promise<GitHubActivity | null> {
	cached ??= (async () => {
		try {
			const [html, profile, repos] = await Promise.all([
				get(`https://github.com/users/${user}/contributions`) as Promise<string>,
				get(`https://api.github.com/users/${user}`, true).catch(() => null),
				get(`https://api.github.com/users/${user}/repos?per_page=100&type=owner`, true).catch(() => []),
			]);
			const days = parseCalendar(html);
			if (days.length === 0) throw new Error('no calendar cells found (markup changed?)');

			const byDate = new Map(days.map((d) => [d.date, d]));
			for (const r of repos as { name: string; fork: boolean; created_at: string }[]) {
				if (!r.fork) byDate.get(r.created_at.slice(0, 10))?.newRepos.push(r.name);
			}

			const active = days.filter((d) => d.count > 0);
			const busiest = active.reduce<Day | null>((b, d) => (!b || d.count > b.count ? d : b), null);
			const { longest, current } = streaks(days);
			return {
				user,
				days,
				total: days.reduce((s, d) => s + d.count, 0),
				activeDays: active.length,
				longestStreak: longest,
				currentStreak: current,
				busiest: busiest && { date: busiest.date, count: busiest.count },
				publicRepos: profile?.public_repos ?? null,
				followers: profile?.followers ?? null,
			};
		} catch (err) {
			console.warn(`[github] activity unavailable, hiding section: ${(err as Error).message}`);
			return null;
		}
	})();
	return cached;
}
