import Link from "next/link";
import type { Metadata } from "next";
import { getPostData, getAllPostSlugs } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import { notFound } from "next/navigation";
import "./post.css";

interface PostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  if (!getAllPostSlugs().includes(params.slug)) {
    return { title: "Post Not Found | Brian Cao" };
  }
  const post = await getPostData(params.slug);
  const description =
    post.summary ??
    `${post.title} - Brian Cao's writing on AI safety and software engineering`;
  return {
    title: `${post.title} | Brian Cao`,
    description,
    openGraph: {
      title: post.title,
      description,
      type: "article",
      publishedTime: post.date,
      authors: ["Brian Cao"],
      url: `/writing/${post.slug}`,
    },
    twitter: {
      card: "summary",
      title: post.title,
      description,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  if (!getAllPostSlugs().includes(params.slug)) {
    notFound();
  }

  const post = await getPostData(params.slug);

  return (
    <main className="flex flex-col py-12 min-h-screen items-center justify-start">
      <article className="w-[310px] md:w-[600px] lg:w-[700px]">
        <div className="mb-8 text-base">
          <Link href="/writing" className="no-underline opacity-70 hover:opacity-100">
            &larr; Writing
          </Link>
        </div>
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold leading-tight mb-3">
            {post.title}
          </h1>
          <p className="text-sm lg:text-base opacity-60">
            {formatDate(post.date)}
          </p>
        </header>
        <div
          className="post-content"
          dangerouslySetInnerHTML={{ __html: post.contentHtml || "" }}
        />
      </article>
    </main>
  );
}
