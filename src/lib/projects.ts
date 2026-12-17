import { getCollection } from 'astro:content';

const ORDER = { Live: 0, Building: 1, Prototype: 2, Archived: 3 } as const;

/** Projects sorted active-first, then newest first. */
export async function getProjects({ featuredOnly = false } = {}) {
	const all = await getCollection('projects', (p) => !featuredOnly || p.data.featured);
	return all.sort(
		(a, b) =>
			ORDER[a.data.status] - ORDER[b.data.status] || b.data.date.getTime() - a.data.date.getTime(),
	);
}
