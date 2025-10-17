import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders'; // Not available with legacy API

const products = defineCollection({
  loader: file("src/data/products.json"),
  schema: z.object({
    id: z.string(),
    breed: z.string(),
    temperament: z.array(z.string()),
  }),
});

export const collections = { products };