import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const schema = z.object({
  id: z.string().max(64).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string().min(1).refine(value => value.trim().split(/\s+/).length <= 30),
  example: z.string().min(1).max(280).optional(),
  status: z.enum(['draft', 'needs-review', 'verified']),
  created: z.coerce.date(),
  updated: z.coerce.date(),
  aliases: z.array(z.string()).optional(),
  segments: z.array(z.string()).optional(),
  prerequisites: z.array(z.string()).optional(),
  level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  evidence: z.enum(['emerging', 'hypothesis']).optional(),
  last_verified: z.coerce.date().optional(),
  references: z.array(z.object({ title: z.string().min(1), url: z.string().url(), type: z.enum(['paper', 'docs', 'engineering', 'other']).optional() })).optional(),
});

const collection = (base: string, pattern: string) => defineCollection({
  loader: glob({ base, pattern, generateId: ({ data }) => String(data.id) }),
  schema,
});

export const collections = {
  concepts: collection('./knowledge', '**/*.md'),
  syntheses: collection('./syntheses', '*.md'),
  paths: collection('./learning-paths', '*.md'),
};
