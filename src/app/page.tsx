import Image from "next/image";
import Link from "next/link";
import Section from "./components/section";
import SocialLinks from "./components/social_links";
import { getSortedPostsData } from "@/lib/posts";
import { formatDate } from "@/lib/format";

export default function Home() {
  const posts = getSortedPostsData();

  return (
    <main className="flex flex-col items-center min-h-screen py-12">
      <div className="w-[310px] md:w-[600px] lg:w-[700px] space-y-14">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="rounded-full overflow-hidden">
            <Image
              src="/BrianCao.jpg"
              alt="Picture of Brian Cao"
              width={100}
              height={100}
              priority
            />
          </div>
          <h1 className="text-4xl font-semibold">Brian Cao</h1>
          <div className="space-y-2">
            <p>Software engineer at Amazon, building in AI safety.</p>
            <p className="opacity-70 text-base lg:text-lg">
              Working on evals, deception detection, and multi-agent collusion
              monitoring.
            </p>
          </div>
          <SocialLinks />
        </div>

        <Section title="Writing">
          <ul className="divide-y divide-line border-y border-line">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/writing/${post.slug}`}
                  className="group block py-5 no-underline"
                >
                  <h3 className="text-2xl font-semibold group-hover:underline underline-offset-4">
                    {post.title}
                  </h3>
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
          <p className="mt-4 text-base">
            <Link href="/writing">All posts &rarr;</Link>
          </p>
        </Section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <Section title="About">
            <p className="text-base lg:text-lg">
              I graduated from the University of Washington in 2025 with a CS
              degree and work as a software engineer at Amazon. I took BlueDot
              Impact&apos;s AGI Strategy course and I&apos;m learning the
              technical side of AI safety by building and writing in public.
            </p>
          </Section>
          <Section title="Activities">
            <p className="text-base lg:text-lg">
              8 hackathon prizes including 1st place at Surf AI 2.0, DubHacks
              NEXT batch 2 EiR, and Lavin Entrepreneurship Program member.
            </p>
          </Section>
        </div>

        <p className="text-center text-base opacity-70">
          <a href="mailto:briancao02@gmail.com">briancao02@gmail.com</a>
        </p>
      </div>
    </main>
  );
}
