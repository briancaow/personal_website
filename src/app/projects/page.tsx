import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects | Brian Cao",
  description: "Past projects: Amethyst and QuikSwitch.",
};

export default function ProjectsPage() {
  return (
    <main className="flex flex-col py-12 min-h-screen items-center justify-start">
      <div className="w-[310px] md:w-[600px] lg:w-[700px]">
        <h1 className="text-4xl font-semibold mb-8">Projects</h1>
        <div className="space-y-5">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block no-underline rounded-xl border border-line p-5 transition-colors hover:bg-surface"
            >
              <div className="flex flex-row flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-3">
                <div className="flex flex-row space-x-3 items-center">
                  <Image
                    src={project.logo}
                    alt={`${project.name} logo`}
                    width={project.logoSize}
                    height={project.logoSize}
                  />
                  <h2 className="text-2xl font-semibold group-hover:underline underline-offset-4">
                    {project.name}
                  </h2>
                </div>
                <span className="whitespace-nowrap text-xs uppercase tracking-widest opacity-60 border border-line rounded-full px-3 py-1">
                  {project.tag}
                </span>
              </div>
              <p className="italic opacity-70 text-base lg:text-lg mb-2">
                {project.tagline}
              </p>
              <p className="text-base lg:text-lg opacity-90">
                {project.description}
              </p>
              <p className="text-sm opacity-60 mt-3 italic">{project.award}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
