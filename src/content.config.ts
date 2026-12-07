import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    lang: z.enum(['en', 'it', 'es', 'de', 'fr']),
    title: z.string(),
    description: z.string(),
    slug: z.string(),
  }),
});

export const collections = { legal };
