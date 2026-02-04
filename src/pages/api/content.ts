import type { APIRoute } from 'astro';
import { z } from 'zod';
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ContentPayloadSchema = z.object({
  collection: z.enum(['articles', 'categories', 'playbooks', 'flowers', 'venues']),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  frontmatter: z.record(z.unknown()),
  content: z.string(),
});

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const parsed = ContentPayloadSchema.parse(body);

    const { collection, slug, frontmatter, content } = parsed;

    // Build frontmatter YAML
    const frontmatterYaml = Object.entries(frontmatter)
      .map(([key, value]) => {
        if (typeof value === 'string') return `${key}: "${value.replace(/"/g, '\\"')}"`;
        if (typeof value === 'number' || typeof value === 'boolean') return `${key}: ${value}`;
        if (value instanceof Date) return `${key}: ${value.toISOString().split('T')[0]}`;
        return `${key}: ${JSON.stringify(value)}`;
      })
      .join('\n');

    const markdown = `---\n${frontmatterYaml}\n---\n\n${content}`;

    // Write to content directory
    const contentDir = join(process.cwd(), 'src', 'content', collection);
    if (!existsSync(contentDir)) {
      mkdirSync(contentDir, { recursive: true });
    }

    const filePath = join(contentDir, `${slug}.md`);
    writeFileSync(filePath, markdown, 'utf-8');

    const relativePath = `src/content/${collection}/${slug}.md`;

    return new Response(
      JSON.stringify({
        success: true,
        path: relativePath,
        message: `Content written to ${relativePath}. Git commit required for deployment.`,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new Response(
        JSON.stringify({
          success: false,
          errors: error.errors,
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
