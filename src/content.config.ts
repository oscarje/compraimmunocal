import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const source = z.object({ title: z.string(), url: z.url() });
const products = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    shortName: z.string(),
    order: z.number(),
    category: z.string(),
    color: z.string(),
    description: z.string(),
    shortDescription: z.string(),
    cardFeatures: z.array(z.string()).max(2),
    finderLabel: z.string(),
    context: z.string(),
    formulation: z.string(),
    ingredients: z.array(z.string()),
    features: z.array(z.string()),
    limits: z.string(),
    nutrition: z.string(),
    presentation: z.string(),
    preparation: z.string(),
    warnings: z.string(),
    studies: z.array(z.string()),
    sources: z.array(source),
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })),
    verified: z.string(),
    status: z.enum(['parcial', 'verificado']),
  }),
});
const studies = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/studies' }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    year: z.number(),
    journal: z.string(),
    url: z.url(),
    doi: z.string().nullable(),
    design: z.string(),
    sample: z.string(),
    population: z.string(),
    formulation: z.string(),
    objective: z.string(),
    results: z.string(),
    limitations: z.string(),
    evidence: z.string(),
    topic: z.string(),
    verified: z.string(),
    verification: z.string(),
  }),
});
export const collections = { products, studies };
