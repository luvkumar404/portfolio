import "server-only";

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { VFile } from "vfile";
import { matter } from "vfile-matter";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  tags: readonly string[];
  draft?: boolean;
  readingTime: number;
  content: string;
};

const directory = path.join(process.cwd(), "content", "blog");
const dateFormatter = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function formatPostDate(date: string): string {
  return dateFormatter.format(new Date(date));
}

export function getBlogUrl(pathname: string): string | undefined {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const origin = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost && `https://${vercelHost}`);
  return origin ? new URL(pathname, origin).href : undefined;
}

function readPost(filename: string): BlogPost {
  const slug = filename.slice(0, -4);
  const file = new VFile(readFileSync(path.join(directory, filename), "utf8"));
  matter(file, { strip: true });
  const { title, description, publishedAt, tags, draft } = file.data.matter as Record<string, unknown>;
  const content = String(file);
  const parsedDate = typeof publishedAt === "string" ? new Date(publishedAt) : new Date(NaN);

  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
    typeof title !== "string" || !title.trim() ||
    typeof description !== "string" || !description.trim() ||
    typeof publishedAt !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(publishedAt) ||
    Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== publishedAt ||
    !Array.isArray(tags) || !tags.length || !tags.every((tag) => typeof tag === "string" && tag.trim()) ||
    (draft !== undefined && typeof draft !== "boolean") || !content.trim()
  ) {
    throw new Error(`Invalid blog post: ${filename}. Check its slug, frontmatter, and body.`);
  }

  const prose = content
    .replace(/^[ \t]{0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]{0,3}\1[ \t]*\r?$/gm, "")
    .replace(/\]\([^\n)]*\)/g, "]");
  const wordCount = prose.match(/[\p{L}\p{N}]+(?:['’–-][\p{L}\p{N}]+)*/gu)?.length ?? 0;

  return {
    slug,
    title,
    description,
    publishedAt,
    tags: [...new Set<string>(tags)],
    draft,
    readingTime: Math.max(1, Math.ceil(wordCount / 225)),
    content,
  };
}

export const getAllPosts = cache((): readonly BlogPost[] =>
  readdirSync(directory)
    .filter((filename) => filename.endsWith(".mdx"))
    .map(readPost)
    .filter((post) => process.env.NODE_ENV !== "production" || !post.draft)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug)),
);

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
