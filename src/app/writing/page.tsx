import Link from "next/link";
import { getSortedPostsData } from "@/lib/posts";
import { formatDate } from "@/lib/format";

export const metadata = {
  title: "Writing | Brian Cao",
  description: "Writing on AI safety, evals, and learning in public.",
};

export default function WritingPage() {
  const posts = getSortedPostsData();

  return (
    <main className="flex flex-col py-12 min-h-screen items-center justify-start">
      <div className="w-[310px] md:w-[600px] lg:w-[700px]">
        <h1 className="text-4xl font-semibold mb-8">Writing</h1>
        <ul className="divide-y divide-line border-y border-line">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/writing/${post.slug}`}
                className="group block py-5 no-underline"
              >
                <h2 className="text-2xl font-semibold group-hover:underline underline-offset-4">
                  {post.title}
                </h2>
                <p className="text-sm lg:text-base opacity-60 mt-1">
                  {formatDate(post.date)}
                </p>
                {post.summary && (
                  <p className="text-base lg:text-lg opacity-80 mt-2">
                    {post.summary}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
