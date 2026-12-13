import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every collection here is edited by committee members through Pages CMS.
// Keep these schemas in step with the fields in .pages.yml.

const optionalText = z.string().optional().nullable().transform((v) => v || undefined);

const home = defineCollection({
  loader: glob({ pattern: 'home.md', base: './src/content' }),
  schema: z.object({
    heading: z.string(),
    intro: optionalText,
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: optionalText,
    menu: z.boolean().default(false),
    order: z.number().default(50),
    showLeadership: z.boolean().default(false),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: optionalText,
    image: optionalText,
    pinned: z.boolean().default(false),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    time: optionalText,
    location: optionalText,
    summary: optionalText,
  }),
});

const newsletters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/newsletters' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    file: optionalText,
    summary: optionalText,
  }),
});

const documents = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/documents' }),
  schema: z.object({
    title: z.string(),
    category: z.string().default('Other'),
    file: optionalText,
    description: optionalText,
    updated: z.coerce.date().optional().nullable(),
  }),
});

export const collections = { home, pages, news, events, newsletters, documents };
