import Link from "next/link";
import { getSortedPostsData } from "@/lib/posts";

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function WritingPage() {
  const posts = getSortedPostsData();

  return (
    <main className="flex flex-col py-10 min-h-screen items-center justify-start">
      <div className="w-[310px] md:w-[600px] lg:w-[700px]">
        <div className="mb-6">
          <Link href="/" className="text-lg hover:underline opacity-75">
            &larr; Back
          </Link>
        </div>
        <h2 className="mb-8">Writing</h2>
        <div className="space-y-6">
          {posts.map((post) => (
            <article key={post.slug} className="border-b border-gray-200 pb-6">
              <Link href={`/writing/${post.slug}`} className="group">
                <h3 className="text-xl font-medium group-hover:underline mb-2">
                  {post.title}
                </h3>
                <p className="text-base opacity-60">{formatDate(post.date)}</p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
