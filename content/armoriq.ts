const workHref = "/work/armoriq";
const intentGymId = "intent-gym";
const tools = { label: "ArmorTools", href: "https://armoriq.ai/tools" };
const sdk = { label: "ArmorIQ SDK", href: "https://docs.armoriq.ai/sdk" };
const cookbook = { label: "ArmorIQ Cookbook", href: "https://docs.armoriq.ai/cookbook" };

export const armoriq = {
  role: "Head of Developer Products & Chief of Staff",
  workHref,
  portfolioTitle: "At ArmorIQ",
  workAreas: [
    {
      id: "armor-tools",
      title: "ArmorTools",
      summary:
        "I lead the roadmap, launches, and growth for ArmorTools and its coding-agent plugins, including ArmorClaude, ArmorCodex, OpenCode, and Antigravity.",
      detail:
        "I’ve led ArmorTools from roadmap and launch through growth. I work with engineering on the product and its plugins and contribute code on GitHub. The portfolio includes ArmorClaude, ArmorCodex, and ArmorOpenCode, alongside our work on Antigravity.",
      homeLinks: [{ ...tools, label: "Explore ArmorTools" }],
      resources: [
        tools,
        { label: "ArmorClaude", href: "https://armoriq.ai/tools/armorclaude" },
        { label: "ArmorCodex", href: "https://armoriq.ai/tools/armorcodex" },
        { label: "ArmorOpenCode", href: "https://armoriq.ai/tools/armoropencode" },
      ],
    },
    {
      id: "developer-adoption",
      title: "SDK & developer relations",
      summary:
        "I lead the SDK and developer relations, including the Cookbook, technical talks, workshops, and events that help developers get started.",
      detail:
        "I lead the developer experience around our Python and TypeScript SDKs, from integration requirements to onboarding. I organize developer events, give technical talks, and lead the Cookbook. I use what I hear from developers to decide which gaps in the product or docs to address.",
      homeLinks: [
        { ...sdk, label: "SDK docs" },
        { ...cookbook, label: "Read the Cookbook" },
      ],
      resources: [sdk, cookbook],
    },
    {
      id: intentGymId,
      title: "Intent Gym",
      summary:
        "I proposed Intent Gym and lead it with engineers. We evaluate whether an agent’s actions match the task it was given.",
      detail:
        "I proposed evaluating whether an agent’s actions match the task it was given. That idea became Intent Gym. I lead the work with engineers, defining what counts as a match and using evaluations to see where agent behavior diverges from the task.",
      homeLinks: [{ label: "Read about Intent Gym", href: `${workHref}#${intentGymId}` }],
      resources: [],
    },
  ],
};
