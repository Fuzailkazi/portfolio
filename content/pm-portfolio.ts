import { armorMetrics, armoriq } from "./armoriq";

export const pmPortfolio = {
  intro: "I build developer products and take them to market.",
  bio: "I joined ArmorIQ as its first hire and founding product manager. I lead Developer Products from roadmap and pricing through launch, and I write specs, build prototypes, and ship code alongside engineering. As Chief of Staff, I work with the CEO and CTO on product strategy, engineering priorities, and growth.",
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
      "I helped improve the platform deployment flow and supported developers with documentation, tutorials, and workshops. On the ecosystem side, I worked on Solana and Polkadot integrations, turning grant-backed requirements into product tasks and developer workflows.",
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
    title: "Turning ArmorIQ’s developer tools into a product line",
    summary:
      "Built the developer products function, led ArmorTools from pricing to launch, and shipped the SDK onboarding and open-source Cookbook that help developers get started.",
    focus: "Product strategy · Hands-on engineering · Go-to-market",
    outcome: "Grew ArmorTools from $0 to $80,000 in revenue in two months",
    role: `${armoriq.role}. I own developer products from idea to revenue: strategy, roadmap, pricing, docs, launches, and developer relations.`,
    context:
      "I joined ArmorIQ as its first hire and founding product manager. By autumn 2026, developers were installing our coding-agent plugins, but nobody owned what happened after the install. Engineering time went to enterprise customers, there was no paid plan, and the SDK docs started halfway through a developer’s journey. I made the case to the CEO and CTO for a dedicated function, and in October 2026 I became Head of Developer Products.",
    decision:
      "I positioned ArmorTools on a problem developers told us they had. In my survey of agent users, most ran two or more coding agents and wanted to see what those agents did. The pitch became “see and control everything your agents do”: show every session and tool call first, then let developers allow, hold, or block. I set the function’s north star as active developers, counted by a verified agent intent in the last 30 days, so the team grows real usage rather than install counts.",
    approach:
      "I set the roadmap, wrote specs alongside engineering, and contributed code to ArmorTools and the platform frontend. I built the Cookbook’s recipe schema, validator, CI checks, and browser, then wrote a Google ADK reference app to show approvals and blocks in action. For go-to-market, I decided how to price and package Pro and put it in front of developers through hackathons, talks, and community programs. I made a runnable example and documentation part of each launch.",
    outcomeDetail:
      "I launched ArmorTools Pro and grew the product from $0 to $80,000 in revenue within two months. ArmorTools reached $5,000 in monthly recurring revenue. We shipped integrations for seven coding agents and gave developers two ways to get started: a five-step SDK onboarding path and runnable examples in the open-source Cookbook.",
    additionalStory: {
      id: "chief-of-staff",
      title: "Chief of Staff: shaping strategy with the founders",
      text: `I work directly with the CEO and CTO on which customers to build for, where to focus engineering time, and how to grow in India. I helped win around 15 enterprise customers and reach ${armorMetrics.enterpriseArr.value} in enterprise ARR in the first few months, working on product demos and customer onboarding alongside the founders. When developer tools and enterprise work were competing for the same engineers, I proposed a split: Developer Products owns the tools developers use, Enterprise owns the agents companies build, and both build on the same SDK. I worked with the CTO to plan shared engineering time and hired ArmorIQ’s India team across engineering, design, and developer relations.`,
    },
    evidence: [
      armorMetrics.launchRevenue,
      armorMetrics.recurringRevenue,
      armorMetrics.enterpriseArr,
      armorMetrics.enterpriseCustomers,
    ],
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
