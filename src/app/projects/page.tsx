import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    slug: "amethyst",
    name: "Amethyst",
    tagline: "What if learning happened where we consumed information?",
    description: "With Amethyst, anyone from students to knowledge-workers will be able to discover, understand, and retain relevant information without leaving their browser.",
    logo: "/AmethystLogo.png",
    logoSize: 30,
    award: "First Place Surf AI 2.0 Hackathon Winner",
  },
  {
    slug: "quikswitch",
    name: "QuikSwitch",
    tagline: "What if we could switch between multiple apps at once?",
    description: "Tired of manually switching between and organizing multiple apps at once? With QuikSwitch, anyone who values efficiency and productivity can streamline their workflow like never before.",
    logo: "/QS_256.png",
    logoSize: 40,
    award: "Prev. Top 50 Paid Productivity App | Featured on GeekWire",
  },
];

export default function ProjectsPage() {
  return (
    <main className="flex flex-col py-10 min-h-screen items-center justify-start">
      <div className="w-[310px] md:w-[600px] lg:w-[700px]">
        <div className="mb-6">
          <Link href="/" className="text-lg hover:underline opacity-75">
            &larr; Back
          </Link>
        </div>
        <h2 className="mb-8">Projects</h2>
        <div className="space-y-8">
          {projects.map((project) => (
            <article key={project.slug} className="border-b border-gray-200 pb-8">
              <Link href={`/projects/${project.slug}`} className="group">
                <p className="opacity-75 italic text-base mb-2">{project.award}</p>
                <div className="flex flex-row space-x-3 items-center mb-2">
                  <Image
                    src={project.logo}
                    alt={`${project.name} Logo`}
                    width={project.logoSize}
                    height={project.logoSize}
                  />
                  <h3 className="text-xl font-medium group-hover:underline">
                    {project.name}
                  </h3>
                </div>
                <p className="opacity-75 italic mb-2">{project.tagline}</p>
                <p className="text-base lg:text-lg">{project.description}</p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
