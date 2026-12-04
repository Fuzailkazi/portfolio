import type { AboutContent } from "@/lib/types";
import { armoriq } from "./armoriq";

export const about: AboutContent = {
  bio: `I’m ${armoriq.role} at ArmorIQ. I joined as the first hire and founding product manager and set the early roadmap. I now lead developer products and developer relations. As Chief of Staff, I work with the founders on product strategy, marketing, growth, and engineering priorities, alongside hiring and company operations. Previously, I helped improve onboarding at AccelChain and led the launch of Marketplace.`,
  labels: {
    trajectory: "Trajectory",
    whatIRun: "What I bring",
    operatingManual: "Operating manual",
  },
  trajectory: [
    {
      version: "v3.1",
      role: "ArmorIQ · Chief of Staff",
      date: "Apr 2026",
      line: "Stepped into Chief of Staff and began coordinating hiring, launches, and operating priorities with the founders.",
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
      line: "Combined product management, code contributions, and developer relations for an AI and Web3 platform serving 5,000+ daily developers.",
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
        "I lead the roadmap and growth for ArmorTools and its plugins, lead product direction for the SDK, and contribute code on GitHub.",
    },
    {
      name: "Developer relations",
      description:
        "I lead developer relations at ArmorIQ, including the Cookbook, documentation, and community events. I give technical talks and bring developer feedback into product planning.",
    },
    {
      name: "GTM and operations",
      description:
        "Lead India go-to-market and take responsibility for the local team, office operations, partnerships, and the coordination that keeps work moving.",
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
