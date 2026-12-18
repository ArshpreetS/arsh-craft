import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			status: z.enum(['Live', 'Building', 'Prototype', 'Archived']),
			// simple-icons export names, e.g. 'siReact'. Unknown names fall back to text.
			stack: z.array(z.object({ label: z.string(), icon: z.string().optional() })),
			cover: image(),
			coverAlt: z.string(),
			repo: z.url().optional(),
			live: z.url().optional(),
			date: z.coerce.date(),
			featured: z.boolean().default(true),
		}),
});

const blog = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			date: z.coerce.date(),
			updated: z.coerce.date().optional(),
			tags: z.array(z.string()).default([]),
			// Optional cover for the blog cards, path relative to the post, e.g. ./cover.jpg.
			// Without one, the card gets a generated colour cover.
			cover: image().optional(),
			coverAlt: z.string().optional(),
			// Drafts show in `npm run dev` only, never in production builds.
			draft: z.boolean().default(false),
		}),
});

export const collections = { projects, blog };
