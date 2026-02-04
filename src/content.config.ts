import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.string(),
    author: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    tldr: z.string(),
    sources: z.array(z.object({
      title: z.string(),
      url: z.string().url().optional(),
    })).optional(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
      ogImage: z.string().optional(),
    }),
    pviImages: z.array(z.object({
      id: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
    })).optional(),
  }),
});

const categories = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/categories' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    order: z.number().optional(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
  }),
});

const playbooks = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/playbooks' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.string(),
    author: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    steps: z.array(z.object({
      title: z.string(),
      description: z.string().optional(),
    })),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
  }),
});

const flowers = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/flowers' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    botanicalName: z.string(),
    commonNames: z.array(z.string()).optional(),
    seasons: z.array(z.string()),
    colors: z.array(z.string()),
    priceRange: z.string().optional(),
    tldr: z.string(),
    pviImages: z.array(z.object({
      id: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
    })).optional(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
  }),
});

const venues = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/venues' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    location: z.string(),
    venueType: z.string(),
    capacity: z.string().optional(),
    tldr: z.string(),
    pviImages: z.array(z.object({
      id: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
    })).optional(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
  }),
});

export const collections = { articles, categories, playbooks, flowers, venues };
