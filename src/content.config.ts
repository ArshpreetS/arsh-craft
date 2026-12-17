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

export const collections = { projects };
