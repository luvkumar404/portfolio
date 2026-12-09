import { formatPostDate, type BlogPost } from "@/lib/blog";

export function PostDetails({ post }: { post: BlogPost }) {
  return (
    <p className="eyebrow blog-post-details">
      <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
      {post.readingTime} min read
      {post.draft && <span>Draft</span>}
    </p>
  );
}

export function PostTags({ tags }: { tags: BlogPost["tags"] }) {
  return (
    <ul className="chip-list" aria-label="Tags" role="list">
      {tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
    </ul>
  );
}
