import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: one Markdown (or MDX) file per post in src/content/blog/.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Lecture notes and talks: one small Markdown file per item in src/content/notes/.
// The body of the file is an optional short abstract.
const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['notes', 'talk']),
    date: z.coerce.date(),
    venue: z.string().optional(),
    description: z.string().optional(),
    pdf: z.string().optional(),
    slides: z.string().optional(),
    video: z.string().optional(),
  }),
});

export const collections = { blog, notes };
