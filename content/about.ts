import type { AboutContent } from "@/lib/types";
import { armoriq } from "./armoriq";

export const about: AboutContent = {
  bio: `I’m ${armoriq.role} at ArmorIQ. I joined as the first hire and founding product manager. I now lead developer products and work with the CEO and CTO on product strategy, where to focus engineering time, and how we grow in India. I helped build the India team and took our developer program across the country. Previously, I helped improve onboarding at AccelChain and led the launch of Marketplace.`,
  labels: {
    trajectory: "Trajectory",
    whatIRun: "What I bring",
    operatingManual: "Operating manual",
  },
  trajectory: [
    {
      version: "v3.2",
      role: "ArmorIQ · Head of Developer Products",
      date: "Oct 2026",
      line: "Made the case for a dedicated developer products function and took ownership of ArmorTools, SDK onboarding, and developer adoption.",
    },
    {
      version: "v3.1",
      role: "ArmorIQ · Chief of Staff",
      date: "Apr 2026",
      line: "Started working directly with the CEO and CTO on product priorities, hiring, and India go-to-market.",
    },
    {
      version: "v3.0.1",
      role: "NextLeap · PM fellowship",
      date: "Dec 2025",
      line: "Graduated as a Top Fellow.",
    },
    {
      version: "v3.0",
      role: "ArmorIQ · AI PM",
      date: "Oct 2025",
      line: "Joined as the first hire and founding product manager, then set the early roadmap and helped take ArmorIQ from idea to launch.",
    },
    {
      version: "v2.0",
      role: "AccelChain (Acqui-hired) · Product Manager",
      date: "2024–25",
      line: "Built blockchain integrations, owned product decisions, and led developer advocacy for a platform that reached 7,000 daily active users at peak.",
    },
    {
      version: "v1.3",
      role: "DApp World · Developer Relations",
      date: "2023",
      line: "Voice of 1,200+ developers; turned community signal into product.",
    },
    {
      version: "v1.2",
      role: "Eastern Royal Company · Product Intern",
      date: "2022",
      line: "Joined a college-incubated startup and worked on Local Streets and immersive VR experiences.",
    },
    {
      version: "v1.1",
      role: "MIT Cybersecurity & Blockchain Club · Co-founder",
      date: "2022",
      line: "Co-founded the Cybersecurity & Blockchain Club at MIT ADT University and led it for two years.",
    },
    {
      version: "v1.0",
      role: "MIT ADT University · B.Tech",
      date: "2020–24",
      line: "Started my B.Tech at MIT ADT University.",
    },
  ],
  runs: [
    {
      name: "Developer products",
      description:
        "I lead ArmorTools and its plugins, own SDK onboarding, and make decisions about what to build, how to price it, and how to launch it.",
    },
    {
      name: "Developer relations",
      description:
        "I built ArmorIQ’s developer program across India through hackathons, technical talks, and community partnerships. I bring what developers tell me back into product planning.",
    },
    {
      name: "Founder partnership",
      description:
        "I work with the founders on product strategy, how we share engineering time across products, and which partnerships and hires support our plans in India.",
    },
    {
      name: "Intent evaluation",
      description:
        "I proposed Intent Gym and lead it with engineers to evaluate whether an agent’s actions match the task it was given.",
    },
  ],
  runScope:
    "I work with engineers, developers, and the founders to decide what we build, how we release it, and what we improve after launch.",
  tasteLabels: {
    now: "Building",
    stack: "Stack",
    reading: "Rabbit hole",
    obsessedWith: "Hot take",
  },
};
