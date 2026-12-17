import Link from "next/link";
import { getPostData, getAllPostSlugs } from "@/lib/posts";
import { notFound } from "next/navigation";
import "./post.css";

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata(props: PostPageProps) {
  const params = await props.params;
  try {
    const post = await getPostData(params.slug);
    return {
      title: `${post.title} | Brian Cao`,
      description: `${post.title} - Brian Cao's writing on AI safety and software engineering`,
    };
  } catch {
    return {
      title: "Post Not Found | Brian Cao",
    };
  }
}

export default async function PostPage(props: PostPageProps) {
  const params = await props.params;
  const slugs = getAllPostSlugs();

  if (!slugs.includes(params.slug)) {
    notFound();
  }

  const post = await getPostData(params.slug);

  return (
    <main className="flex flex-col py-10 min-h-screen items-center justify-start">
      <article className="w-[310px] md:w-[600px] lg:w-[700px]">
        <div className="mb-6">
          <Link href="/writing" className="text-lg hover:underline opacity-75">
            &larr; Writing
          </Link>
        </div>
        <header className="mb-8">
          <h2 className="mb-3">{post.title}</h2>
          <p className="text-base opacity-60">{formatDate(post.date)}</p>
        </header>
        <div
          className="post-content"
          dangerouslySetInnerHTML={{ __html: post.contentHtml || "" }}
        />
      </article>
    </main>
  );
}
