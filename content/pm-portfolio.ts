import { armoriq } from "./armoriq";

export const pmPortfolio = {
  intro: "I work with founders on what to build, how to launch it, and how to grow adoption.",
  bio: "I joined ArmorIQ as its first hire and founding product manager and owned the roadmap from the start. Today I lead the products developers use to govern AI agents, run developer relations, and contribute code. As Chief of Staff, I work with the founders on product strategy, marketing, growth, and what we need from engineering to deliver.",
  supporting:
    "Previously at AccelChain (Acqui-hired), I combined product management and developer relations to improve platform onboarding and launch Marketplace.",
  actions: {
    work: "See my work at ArmorIQ",
    email: "Email me",
    resume: "Résumé PDF ↗",
    requestResume: "Request résumé by email",
    resumeSubject: "Résumé request",
    about: "More about me →",
  },
  evidenceLabel: "Platform onboarding at AccelChain (Acqui-hired)",
  evidence: [
    { value: "35%", label: "less time to first deploy" },
    { value: "30+", label: "developers interviewed" },
  ],
  evidenceLink: "How we improved onboarding →",
  experienceTitle: "Experience",
  exercisesTitle: "Independent product exercises",
  exercisesIntro:
    "Fellowship work and independent explorations of activation, onboarding, and user experience.",
  footer: "Let’s talk product",
  footerDescription:
    "Get in touch about developer products, agent evaluations, or something you’re building.",
  workIntro:
    "How I’ve worked with founders on company priorities, led developer products, and helped teams launch and grow them.",
};

export const productCases = [
  {
    slug: "accelchain-product",
    company: "AccelChain (Acqui-hired)",
    title: "Helping developers reach their first deployment",
    summary:
      "Used developer interviews to shape improvements to the platform deployment flow. The team’s changes reduced time-to-first-deploy by 35%.",
    focus: "Discovery · Onboarding · Activation",
    outcome: "35% less time to first deploy",
    role: "Product Manager, working across product management and developer relations",
    context:
      "Developers were getting stuck before their first deployment on AccelChain. I interviewed 30+ developers and used interviews and support conversations to understand the friction, then worked with engineering on changes to the platform deployment flow.",
    decision:
      "Focus on helping developers complete the path to a first deployment on the platform. I worked on deployment guidance and feature sequencing, translating developer feedback into scoped improvements with engineering.",
    approach:
      "I helped improve the platform deployment flow, reviewed the experience before launch, and supported developers with documentation, tutorials, and workshops.",
    outcomeDetail:
      "The deployment flow changes reduced time-to-first-deploy by 35%. This was a team outcome; my contribution covered developer research, product scoping, deployment guidance, and collaboration with engineering.",
    additionalStory: {
      id: "marketplace-launch",
      title: "Launching AccelChain Marketplace",
      text: "I led product planning and launch for Marketplace. I defined how developers would discover projects built in the ecosystem and worked with the team on the user flows. Marketplace became AccelChain’s largest acquisition channel within two months.",
    },
    evidence: [{ value: "35%", label: "less time to first deploy" }],
  },
  {
    slug: "armoriq",
    company: "ArmorIQ",
    title: "Building the developer product portfolio at ArmorIQ",
    summary:
      "Built the product function as ArmorIQ’s first hire, led ArmorTools and its plugins from roadmap through growth, and proposed Intent Gym.",
    focus: "Developer products · Agent tooling · Evaluations",
    outcome: "Three initial integrations shipped on a shared foundation",
    role: armoriq.role,
    context:
      "I joined ArmorIQ as its first hire and founding product manager, when the product was still an idea. I set the early roadmap, worked directly with developers, and saw that manual integrations were slowing onboarding. Developers needed a consistent way to add security controls to their agent workflows.",
    decision:
      "I defined a shared API and SDK across products so each integration could reuse the same rules for authentication, permissions, policy checks, and logging.",
    approach:
      "I turned developer feedback into roadmap priorities, prototyped onboarding flows, and contributed code on GitHub. I worked with engineers on API contracts and release readiness, then used demos, events, and technical talks to introduce the tools and learn where developers got stuck.",
    outcomeDetail:
      "The team shipped ArmorClaude, ArmorCodex, and ArmorClaw using the same integration pattern. I lead ArmorTools growth and the roadmap for its plugins. I also proposed Intent Gym and now lead the evaluation work with engineering.",
    additionalStory: {
      id: "chief-of-staff",
      title: "Chief of Staff at ArmorIQ",
      text: "I bring customer and developer feedback to the founders when we discuss product and growth priorities. For launches, I coordinate engineering release readiness with developer documentation, demos, marketing content, and outreach. I also work with the founders on India go-to-market and coordinate hiring across engineering, marketing, design, and developer relations.",
    },
    evidence: [],
  },
];

export const caseLabels = {
  context: "The problem",
  decision: "The product decision",
  approach: "What I did",
  outcome: "What changed",
  scope: "My role",
  more: "More about the role",
  read: "Read product story →",
};
