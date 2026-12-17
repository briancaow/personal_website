"use client";
import Image from "next/image";
import Section from "./components/section";
import GitHubCalendar, { Props } from "react-github-calendar";
import "bootstrap/dist/css/bootstrap.min.css";
import Link from "next/link";

export default function Home() {
  const selectLastHalfYear: Props["transformData"] = (contributions) => {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();
    const shownMonths = 6;

    return contributions.filter((activity) => {
      const date = new Date(activity.date);
      const monthOfDay = date.getMonth();

      return (
        date.getFullYear() === currentYear &&
        monthOfDay > currentMonth - shownMonths &&
        monthOfDay <= currentMonth
      );
    });
  };

  return (
    <main className="flex flex-col py-10 min-h-screen items-center justify-start">
      <div className="w-[310px] md:w-[400px] lg:w-[600px]">
        <div className="flex flex-col py-3 px-3 m-3 items-center space-y-3">
          <div className="rounded-full overflow-hidden">
            <Image
              src="/BrianCao.jpg"
              alt="Picture of author"
              width={100}
              height={100}
            />
          </div>
          <h2>Brian Cao</h2>
          <div className="text-center">
            <p>
              Software engineer at Amazon, building in AI safety.
            </p>
            <p className="mt-2 opacity-75 text-base lg:text-lg">
              Working on evals, deception detection, and multi-agent collusion monitoring.
            </p>
          </div>
          <div className="flex flex-row items-center space-x-1">
            <a
              target="_blank"
              href="https://github.com/briancaow"
              rel="noopener noreferrer"
            >
              <Image
                src="/github.png"
                alt="GitHub Logo"
                width={40}
                height={40}
                className="hover:opacity-75"
              />
            </a>
            <a
              target="_blank"
              href="https://www.linkedin.com/in/bcao/"
              rel="noopener noreferrer"
            >
              <Image
                src="/LinkedIn.png"
                alt="linkedIn Logo"
                width={40}
                height={40}
                className="hover:opacity-75"
              />
            </a>
            <a
              href="mailto:briancao02@gmail.com"
              className="flex items-center justify-center w-10 h-10 hover:opacity-75"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-7 h-7"
              >
                <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-row flex-wrap justify-center items-start">
        <Section title="About">
          <p>
            🎓 CS, University of Washington &apos;25 <br />
            💻 Software Engineer at Amazon <br />
            📚 BlueDot Impact AGI Strategy <br />
            🇻🇳 Vietnamese <br />
          </p>
        </Section>

        <Section title="Writing">
          <div>
            <p>
              <Link href="/writing/learning-ai-safety-botc-monitor" className="underline">
                Learning AI safety by building a Blood on the Clocktower monitor
              </Link>
              <br />
              <span className="text-base opacity-60">December 16, 2026</span>
            </p>
            <p className="mt-3">
              <Link href="/writing" className="text-base underline opacity-75">
                All posts &rarr;
              </Link>
            </p>
          </div>
        </Section>

        <Section title="GitHub">
          <div>
            <GitHubCalendar
              username={"briancaow"}
              transformData={selectLastHalfYear}
              colorScheme="light"
              hideColorLegend
              fontSize={16}
              labels={{
                totalCount: "{{count}} contributions in the last half year",
              }}
            />
          </div>
        </Section>

        <Section title="Activities">
          <div>
            <p className="text-base lg:text-lg">
              8 hackathon prizes including 1st place at Surf AI 2.0, DubHacks NEXT batch 2 EiR, and Lavin Entrepreneurship Program member.
            </p>
          </div>
        </Section>
      </div>

      <div className="flex flex-col items-center mx-5 mt-8 space-y-4">
        <h2>Let&apos;s Connect</h2>
        <p>Email: briancao02@gmail.com</p>
        <div className="flex flex-row items-center space-x-1">
          <a
            target="_blank"
            href="https://github.com/briancaow"
            rel="noopener noreferrer"
          >
            <Image
              src="/github.png"
              alt="GitHub Logo"
              width={40}
              height={40}
              className="hover:opacity-75"
            />
          </a>
          <a
            target="_blank"
            href="https://www.linkedin.com/in/bcao/"
            rel="noopener noreferrer"
          >
            <Image
              src="/LinkedIn.png"
              alt="linkedIn Logo"
              width={40}
              height={40}
              className="hover:opacity-75"
            />
          </a>
        </div>
        <p className="mt-4 text-base opacity-60">
          <Link href="/projects" className="underline">
            Past projects &rarr;
          </Link>
        </p>
      </div>
    </main>
  );
}
