import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getAllPosts, getBlogUrl } from "@/lib/blog";
import { PostDetails, PostTags } from "./post-details";

const description = "Backend engineering notes on APIs, databases, and security.";
const url = getBlogUrl("/blog");

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", title: "Blog", description, url },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main id="main" tabIndex={-1} className="container inner-page blog-page">
      <header className="inner-heading blog-index-heading">
        <h1>Blog</h1>
        <p>{description}</p>
      </header>
      <div className="blog-post-list">
        {posts.map((post) => (
          <article className="blog-post-row" key={post.slug}>
            <PostDetails post={post} />
            <h2>
              <Link href={`/blog/${post.slug}`}>
                {post.title} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </h2>
            <p className="blog-description">{post.description}</p>
            <PostTags tags={post.tags} />
          </article>
        ))}
        {!posts.length && <p>No posts have been published yet.</p>}
      </div>
    </main>
  );
}
