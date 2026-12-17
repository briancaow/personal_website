"use client";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import AmethystCarousel from "../../components/amethyst_carousel";
import QuikSwitchCarousel from "../../components/quik_switch_carousel";
import "bootstrap/dist/css/bootstrap.min.css";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

const projectData: Record<string, {
  name: string;
  tagline: string;
  description: string;
  logo: string;
  logoSize: number;
  award: string;
  carousel: "amethyst" | "quikswitch";
  privacyPolicy?: string;
  geekwireLink?: string;
}> = {
  amethyst: {
    name: "Amethyst",
    tagline: "What if learning happened where we consumed information?",
    description: "With Amethyst, anyone from students to knowledge-workers will be able to discover, understand, and retain relevant information without leaving their browser.",
    logo: "/AmethystLogo.png",
    logoSize: 30,
    award: "First Place Surf AI 2.0 Hackathon Winner",
    carousel: "amethyst",
    privacyPolicy: "/amethyst_privacy_policy",
  },
  quikswitch: {
    name: "QuikSwitch",
    tagline: "What if we could switch between multiple apps at once?",
    description: "Tired of manually switching between and organizing multiple apps at once? With QuikSwitch, anyone who values efficiency and productivity can streamline their workflow like never before.",
    logo: "/QS_256.png",
    logoSize: 60,
    award: "Prev. Top 50 Paid Productivity App",
    carousel: "quikswitch",
    geekwireLink: "https://www.geekwire.com/2023/univ-of-washington-students-show-off-their-startup-ideas-at-dubhacks-next-demo-day/",
  },
};

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projectData[params.slug];

  if (!project) {
    notFound();
  }

  return (
    <main className="flex flex-col py-10 min-h-screen items-center justify-start">
      <div className="w-[310px] md:w-[600px] lg:w-[900px]">
        <div className="mb-6">
          <Link href="/projects" className="text-lg hover:underline opacity-75">
            &larr; Projects
          </Link>
        </div>
        
        <div className="flex flex-col lg:flex-row lg:justify-between w-full items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
          <div className="flex flex-col items-center lg:items-start space-y-3 lg:w-1/3">
            <p className="opacity-75 italic">
              {project.award}
              {project.geekwireLink && (
                <>
                  {" | Featured on "}
                  <a href={project.geekwireLink} target="_blank" rel="noopener noreferrer" className="underline">
                    GeekWire
                  </a>
                </>
              )}
            </p>
            <div className="flex flex-row space-x-3 items-center">
              <Image
                src={project.logo}
                alt={`${project.name} Logo`}
                width={project.logoSize}
                height={project.logoSize}
              />
              <h2>{project.name}</h2>
            </div>
            <h3 className="opacity-75 italic">{project.tagline}</h3>
            <p>{project.description}</p>
            {project.privacyPolicy && (
              <Link href={project.privacyPolicy} className="underline">
                Privacy Policy
              </Link>
            )}
          </div>
          
          <div className="lg:w-2/3">
            {project.carousel === "amethyst" && <AmethystCarousel />}
            {project.carousel === "quikswitch" && <QuikSwitchCarousel />}
          </div>
        </div>
      </div>
    </main>
  );
}
