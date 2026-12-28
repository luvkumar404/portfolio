import Link from "next/link";
import { getAllPosts, formatPostDate } from "@/lib/blog";

export function Writing() {
  const posts = getAllPosts().slice(0, 3);
  if (!posts.length) return null;

  return (
    <section className="section container writing" aria-labelledby="writing-title">
      <header>
        <h2 id="writing-title">Writing</h2>
        <Link href="/blog">All posts →</Link>
      </header>
      <ul>
        {posts.map(post => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
          </li>
        ))}
      </ul>
    </section>
  );
}
