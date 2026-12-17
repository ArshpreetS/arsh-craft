import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../lib/blog';
import { site } from '../data/site';

export async function GET(context: APIContext) {
	// Never publish drafts to the feed, even when previewing them.
	const posts = (await getPosts()).filter((p) => !p.data.draft);
	return rss({
		title: `${site.name} · Blog`,
		description: 'Notes on building, breaking and fixing things on the web.',
		site: context.site ?? site.url,
		items: posts.map((p) => ({
			title: p.data.title,
			description: p.data.description,
			pubDate: p.data.date,
			categories: p.data.tags,
			link: `/blog/${p.id}/`,
		})),
		customData: '<language>en</language>',
	});
}
