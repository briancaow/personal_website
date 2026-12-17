export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  logoSize: number;
  tag: string;
  award: string;
  carousel: "amethyst" | "quikswitch";
  privacyPolicy?: string;
  geekwireLink?: string;
}

export const projects: Project[] = [
  {
    slug: "amethyst",
    name: "Amethyst",
    tagline: "What if learning happened where we consumed information?",
    description:
      "With Amethyst, anyone from students to knowledge-workers will be able to discover, understand, and retain relevant information without leaving their browser.",
    logo: "/AmethystLogo.png",
    logoSize: 36,
    tag: "Learning tool",
    award: "First Place Surf AI 2.0 Hackathon Winner",
    carousel: "amethyst",
    privacyPolicy: "/amethyst_privacy_policy",
  },
  {
    slug: "quikswitch",
    name: "QuikSwitch",
    tagline: "What if we could switch between multiple apps at once?",
    description:
      "Tired of manually switching between and organizing multiple apps at once? With QuikSwitch, anyone who values efficiency and productivity can streamline their workflow like never before.",
    logo: "/QS_256.png",
    logoSize: 36,
    tag: "Mac app",
    award: "Prev. Top 50 Paid Productivity App",
    carousel: "quikswitch",
    geekwireLink:
      "https://www.geekwire.com/2023/univ-of-washington-students-show-off-their-startup-ideas-at-dubhacks-next-demo-day/",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
