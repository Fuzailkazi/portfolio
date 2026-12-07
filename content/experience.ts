import { armorMetrics, armoriq } from "./armoriq";

export const experience = [
  {
    company: "ArmorIQ",
    logo: "/armoriq.png",
    role: armoriq.role,
    period: "2025 — present",
    summary:
      `I joined as **ArmorIQ’s first hire and founding product manager**. I set engineering priorities with the CTO, shipped code, and led product, marketing, and go-to-market. I grew ArmorTools from $0 to **${armorMetrics.launchRevenue.value} in revenue in two months** and reached **${armorMetrics.recurringRevenue.value} MRR**. On the enterprise side, I helped win **around 15 customers** and reach **${armorMetrics.enterpriseArr.value} ARR in the first few months**.`,
    contributions: [
      `**Led the ArmorTools go-to-market**, taking the product from $0 to ${armorMetrics.launchRevenue.value} in revenue within two months and reaching ${armorMetrics.recurringRevenue.value} in monthly recurring revenue.`,
      `**Helped grow early enterprise ARR to ${armorMetrics.enterpriseArr.value}**, working with the founders on product demos, onboarding, and feedback from early customers.`,
      "**Made the case for a dedicated Developer Products function** and took ownership of it in October 2026, from roadmap and pricing through launch and adoption.",
      "**Helped shape company priorities with the founders**, including how Developer Products and Enterprise divide responsibilities and share engineering time.",
      "**Built ArmorIQ’s developer program across India**, organizing events with universities and developer communities.",
      "**Lead ArmorTools and its coding-agent plugins**, including the console roadmap, Free and Pro packaging, and the Pro launch.",
      "**Shipped ArmorTools integrations for seven coding agents** with engineering. I wrote technical specs and contributed code to ArmorTools and the platform frontend.",
      "**Rebuilt Python and TypeScript SDK onboarding** around five steps to a first governed tool call.",
      "**Created the open-source ArmorIQ Cookbook**, including the recipe schema, automated checks, and the Google ADK Ops Copilot reference app.",
      "**Proposed Intent Gym and lead it with engineers**, defining how we evaluate whether agent actions match the tasks they were given.",
      "**Owned product vision, strategy, and roadmap** for the agent runtime security SDK and platform, serving AI engineers, security teams, and internal product teams. Built the product function around **250+ discovery conversations**.",
      "**Defined the shared API and SDK foundation** across authentication, policy invocation, tool permissions, logging, failure states, usage metering, and integration behavior.",
      "**Shipped ArmorClaude, ArmorCodex, and ArmorClaw on one integration pattern** in partnership with engineering.",
      "**Supported customer adoption at ArmorIQ**, building tailored demos, onboarding customers and partners, and translating their feedback into product improvements.",
      "**Owned security evaluation strategy** for prompt injection, tool misuse, excessive permissions, and unsafe agent behavior, balancing enforcement with developer experience and latency budgets.",
    ],
    href: armoriq.workHref,
    linkLabel: "Read the ArmorIQ case study →",
  },
  {
    company: "AccelChain",
    displayCompany: "AccelChain (Acqui-hired)",
    logo: "/accelchain.jpg",
    role: "Product Manager",
    period: "2024 — 2025",
    summary:
      "I helped turn **Solana and Polkadot ecosystem requirements** into platform integrations and developer workflows. I worked with engineering to cut time to first deployment by **35%** and led Marketplace from launch to AccelChain’s **largest acquisition channel in two months**.",
    contributions: [
      "**Managed product priorities and requirements** for a platform serving **5,000+ daily active developers**, working with engineering on improvements informed by developer feedback.",
      "**Interviewed 30+ developers and helped improve the platform deployment flow**. The team’s changes reduced time-to-first-deploy by **35%**.",
      "**Led product planning and launch for AccelChain Marketplace**, which became the platform's **largest acquisition channel within two months**.",
      "**Supported developer adoption through documentation, tutorials, workshops, and the AccelChain Build Program**, which supported **100+ developers** and **20+ production-ready projects**.",
      "**Contributed to grant-backed Solana and Polkadot integrations**, translating ecosystem requirements into product tasks and developer workflows.",
    ],
    href: "/work/accelchain-product",
    linkLabel: "Read the full story →",
  },
  {
    company: "DApp World",
    logo: "/dapp-world.png",
    role: "Developer Relations Intern",
    period: "2023",
    summary:
      "As **DApp World’s first DevRel**, I taught **1,200+ developers** through workshops, bootcamps, and hackathons. The technical content and community campaigns I ran helped grow the user base by **15%**.",
    contributions: [
      "**Served as the community's primary point of contact**, responding to questions and helping maintain a welcoming, supportive atmosphere.",
      "**Helped new members onboard** by explaining the platform, sharing useful resources and updates, and creating guides that made information easier to find.",
      "**Educated 1,200+ developers** through Solidity and dApp workshops, bootcamps, and hackathons.",
      "**Created technical content and ran AMAs and campaigns** that contributed to **15% user growth**, while managing Discord and Twitter.",
      "**Gathered community feedback and resolved GitHub issues**, bringing usability and feature insights to product and engineering teams.",
      "**Ran Q&As, webinars, and feedback surveys** to encourage participation and learn what members needed from the platform.",
      "**Tracked CTR, MAU, retention, engagement, growth, and sentiment** to understand community health and inform program decisions.",
    ],
  },
  {
    company: "Eastern Royal Company",
    logo: "/eastern-royal-company.png",
    role: "Product Intern",
    period: "Jan 2022 — Dec 2022",
    summary:
      "I contributed to **three projects** at a college-incubated studio: the open-world game Local Streets and two VR experiences. I managed product and voiced a character for Local Streets, and helped build a university campus tour and a recreation of Raigad Fort.",
    contributions: [
      "**Served as Product Manager for Local Streets**, a GTA-inspired open-world game, and voiced one of its characters.",
      "**Helped develop a VR campus tour for MIT ADT University.**",
      "**Contributed to a VR recreation of Raigad Fort**, a large-scale real-time heritage experience created for government stakeholders.",
    ],
  },
];

export const advocacy = [
  {
    title: "Documentation & cookbooks",
    description:
      "At ArmorIQ, I write, maintain, and update documentation, and create cookbook examples that help developers put the product to use.",
    focus: "Getting from a question to a working integration",
  },
  {
    title: "Technical content & video",
    description:
      "I create product and technical content to explain how things work. My video work includes product storytelling using Remotion and HyperFrames.",
    focus: "Making technical products easier to understand",
  },
  {
    title: "Events & developer communities",
    description:
      "I have organized workshops, hackathons, and technical seminars, given talks, and worked directly with developer communities.",
    focus: "Teaching, listening, and bringing feedback back to product",
  },
];
