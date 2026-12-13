import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const berita = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/berita' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['politik','ekonomi','teknologi','lokal','olahraga','gaya-hidup']),
    region: z.string().default('Jakarta'),
    author: z.string().default('Redaksi Indonesia Terkini'),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    image: z.string().default('/images/hero-jakarta.jpg'),
    imageCaption: z.string().optional(),
    featured: z.boolean().default(false),
    editorsPick: z.boolean().default(false),
    popularScore: z.number().default(0),
    tags: z.array(z.string()).default([]),
    ringkasan: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});
export const collections = { berita };
