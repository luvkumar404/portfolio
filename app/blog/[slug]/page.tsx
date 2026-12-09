import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { getAllPosts, getBlogUrl, getPostBySlug } from "@/lib/blog";
import { CopyCode } from "../copy-code";
import { PostDetails, PostTags } from "../post-details";

type PostPageProps = { params: Promise<{ slug: string }> };
type HeadingProps = React.ComponentPropsWithoutRef<"h2">;
type CodeProps = React.ComponentPropsWithoutRef<"pre"> & { "data-language"?: string };

const languageNames: Record<string, string> = { ts: "TypeScript", typescript: "TypeScript", sql: "SQL" };

function HeadingAnchor({ id, children }: HeadingProps) {
  return id ? (
    <a href={`#${id}`}>
      {children} <span aria-hidden="true">#</span>
    </a>
  ) : children;
}

const mdxComponents = {
  h2: ({ id, children, ...props }: HeadingProps) => (
    <h2 id={id} {...props}><HeadingAnchor id={id}>{children}</HeadingAnchor></h2>
  ),
  h3: ({ id, children, ...props }: HeadingProps) => (
    <h3 id={id} {...props}><HeadingAnchor id={id}>{children}</HeadingAnchor></h3>
  ),
  pre: ({ "data-language": language = "text", ...props }: CodeProps) => {
    const label = languageNames[language] ?? language;

    return (
      <>
        <div className="blog-code-toolbar">
          <span>{label}</span>
          <CopyCode language={label} />
        </div>
        <pre {...props} data-language={language} tabIndex={0} aria-label={`${label} code`} />
      </>
    );
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

async function requirePost(params: PostPageProps["params"]) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { title, description, publishedAt, tags, slug, draft } = await requirePost(params);
  const url = getBlogUrl(`/blog/${slug}`);

  return {
    title,
    description,
    ...(url && { alternates: { canonical: url } }),
    ...(draft && { robots: { index: false } }),
    openGraph: { type: "article", title, description, url, publishedTime: publishedAt, tags: [...tags] },
    twitter: { card: "summary", title, description },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await requirePost(params);
  const posts = getAllPosts();
  const index = posts.findIndex(({ slug }) => slug === post.slug);
  const previous = posts[index + 1];
  const next = posts[index - 1];
  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
    options: {
      blockJS: true,
      mdxOptions: {
        rehypePlugins: [
          rehypeSlug,
          [rehypePrettyCode, {
            theme: { light: "github-light", dark: "github-dark" },
            keepBackground: false,
            grid: false,
          }],
        ],
      },
    },
  });

  return (
    <main id="main" tabIndex={-1} className="container inner-page blog-page">
      <Link href="/blog" className="text-link"><ArrowLeft size={17} aria-hidden="true" /> All posts</Link>
      <article>
        <header className="inner-heading blog-article-heading">
          <PostDetails post={post} />
          <h1>{post.title}</h1>
          <PostTags tags={post.tags} />
        </header>
        <div className="blog-prose">{content}</div>
      </article>
      {(previous || next) && (
        <nav aria-label="Adjacent posts" className="blog-pagination">
          {previous && (
            <Link href={`/blog/${previous.slug}`} className="blog-previous">
              <span className="eyebrow"><ArrowLeft size={14} aria-hidden="true" /> Previous post</span>
              {previous.title}
            </Link>
          )}
          {next && (
            <Link href={`/blog/${next.slug}`} className="blog-next">
              <span className="eyebrow">Next post <ArrowRight size={14} aria-hidden="true" /></span>
              {next.title}
            </Link>
          )}
        </nav>
      )}
    </main>
  );
}
