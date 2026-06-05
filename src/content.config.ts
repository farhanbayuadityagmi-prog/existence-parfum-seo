import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    brand: z.string().optional(),
    product: z.string().optional(),
    image: z.string().optional(),
    primary_keyword: z.string().optional(),
    shopeeUrl: z.string().optional(),
    price: z.string().optional(),
    tagline: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    primary_keyword: z.string(),
    cluster: z.string().optional(),
  }),
});

const seo = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/seo' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    primary_keyword: z.string(),
    cluster: z.string().optional(),
  }),
});

export const collections = { products, blog, seo };
