import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const practiceAreas = defineCollection({
  loader: file('src/content/practice-areas.json'),
  schema: z.object({
    index: z.number().int().min(1).max(10),
    title: z.string(),
    summary: z.string(),
    audience: z.string().optional(),
  }),
});

const people = defineCollection({
  loader: file('src/content/people.json'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      credentials: z.string(),
      bio: z.string(),
      practices: z.array(z.string()),
      photo: image().optional(),
      photoAlt: z.string().optional(),
    }),
});

const testimonials = defineCollection({
  loader: file('src/content/testimonials.json'),
  schema: z.object({
    name: z.string(),
    rating: z.number().min(0).max(5),
    quote: z.string(),
  }),
});

export const collections = { practiceAreas, people, testimonials };
