// Shared layout for the year heatmaps (GitHub, Strava): week columns Sun..Sat plus month labels.

export const fmtDate = (iso: string, opts: Intl.DateTimeFormatOptions, locale = 'en-US') =>
	new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, { timeZone: 'UTC', ...opts });

export function toWeeks<T extends { date: string }>(days: T[]) {
	const weeks: (T | null)[][] = [];
	let months: { col: number; label: string }[] = [];
	if (days.length === 0) return { weeks, months };
	const firstDow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
	const cells: (T | null)[] = [...Array(firstDow).fill(null), ...days];
	for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
	weeks.forEach((w, col) => {
		const first = w.find((d) => d && d.date.endsWith('-01')) ?? (col === 0 ? w.find(Boolean) : undefined);
		if (first) months.push({ col, label: fmtDate(first.date, { month: 'short' }) });
	});
	// Drop a month label that would collide with the next one.
	months = months.filter((m, i) => !months[i + 1] || months[i + 1].col - m.col >= 3);
	return { weeks, months };
}

/** Longest run of consecutive days where `active` is true. */
export function longestStreak<T>(days: T[], active: (d: T) => boolean) {
	let longest = 0;
	let run = 0;
	for (const d of days) {
		run = active(d) ? run + 1 : 0;
		longest = Math.max(longest, run);
	}
	return longest;
}
