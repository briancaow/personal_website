import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AmethystCarousel from "../../components/amethyst_carousel";
import QuikSwitchCarousel from "../../components/quik_switch_carousel";
import { getProject, projects } from "@/lib/projects";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProject(params.slug);
  if (!project) {
    return { title: "Project Not Found | Brian Cao" };
  }
  return {
    title: `${project.name} | Brian Cao`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="flex flex-col py-12 min-h-screen items-center justify-start">
      <div className="w-[310px] md:w-[600px] lg:w-[700px]">
        <div className="mb-8 text-base">
          <Link href="/projects" className="no-underline opacity-70 hover:opacity-100">
            &larr; Projects
          </Link>
        </div>

        <div className="flex flex-col w-full gap-10">
          <div className="flex flex-col space-y-3">
            <p className="opacity-70 italic text-base lg:text-lg">
              {project.award}
              {project.geekwireLink && (
                <>
                  {" | Featured on "}
                  <a
                    href={project.geekwireLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GeekWire
                  </a>
                </>
              )}
            </p>
            <div className="flex flex-row space-x-3 items-center">
              <Image
                src={project.logo}
                alt={`${project.name} logo`}
                width={project.logoSize}
                height={project.logoSize}
              />
              <h1 className="text-4xl font-semibold">{project.name}</h1>
            </div>
            <h2 className="opacity-70 italic text-xl font-medium">
              {project.tagline}
            </h2>
            <p>{project.description}</p>
            {project.privacyPolicy && (
              <p className="text-base">
                <Link href={project.privacyPolicy}>Privacy Policy</Link>
              </p>
            )}
          </div>

          <div className="w-full">
            {project.carousel === "amethyst" && <AmethystCarousel />}
            {project.carousel === "quikswitch" && <QuikSwitchCarousel />}
          </div>
        </div>
      </div>
    </main>
  );
}
