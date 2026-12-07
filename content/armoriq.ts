const workHref = "/work/armoriq";
const toolsId = "armor-tools";
const teamsId = "teams";
const sdkId = "developer-adoption";
const cookbookId = "cookbook";
const tools = { label: "ArmorTools", href: "https://armoriq.ai/tools" };
const sdk = { label: "ArmorIQ SDK", href: "https://docs.armoriq.ai/sdk" };
const cookbook = { label: "Cookbook on GitHub", href: "https://github.com/armoriq/cookbook" };
const cookbookSite = { label: "cookbook.armoriq.ai", href: "https://cookbook.armoriq.ai" };
const opsCopilot = {
  label: "Google ADK Ops Copilot",
  href: "https://docs.armoriq.ai/cookbook/adk-agent",
};

export const armorMetrics = {
  launchRevenue: { value: "$80,000", label: "ArmorTools revenue in its first two months" },
  recurringRevenue: { value: "$5,000", label: "ArmorTools monthly recurring revenue" },
  enterpriseArr: { value: "$300,000", label: "ArmorIQ enterprise ARR in the first few months" },
  enterpriseCustomers: { value: "≈15", label: "ArmorIQ enterprise customers" },
  paidCustomers: { value: "≈1,000", label: "ArmorTools paid customers" },
  freeUsers: { value: "≈3,000", label: "ArmorTools free users" },
  sdkInstalls: { value: "64,000", label: "ArmorIQ SDK installs" },
  claudeDownloads: { value: "≈12,000", label: "ArmorClaude downloads" },
  codexDownloads: { value: "9,000", label: "ArmorCodex downloads" },
};

export const armoriq = {
  role: "Head of Developer Products & Chief of Staff",
  workHref,
  portfolioTitle: "What I built at ArmorIQ",
  adoptionEvidence: [
    armorMetrics.paidCustomers,
    armorMetrics.freeUsers,
    armorMetrics.sdkInstalls,
    armorMetrics.claudeDownloads,
    armorMetrics.codexDownloads,
  ],
  workAreas: [
    {
      id: toolsId,
      title: "ArmorTools",
      summary:
        "I lead the console and plugins that let developers see and control what their coding agents do, across Claude Code, Codex, OpenCode, Antigravity and more.",
      detail:
        "ArmorTools is one console plus plugins for Claude Code, OpenAI Codex, OpenCode, Google Antigravity, Gemini CLI, GitHub Copilot and OpenClaw. Developers can see every session, intent plan and tool call, then write policies to allow calls, hold them for approval, or block them. ArmorClaude first blocked everything by default. After developers uninstalled it, we switched the default to allow and record so they could see what it did before writing a rule. I own the roadmap, designed the product’s packaging, set the Pro price, and launched it in October 2026 through hackathons and community programs.",
      homeLinks: [{ label: "How we built ArmorTools", href: `${workHref}#${toolsId}` }],
      resources: [tools],
    },
    {
      id: teamsId,
      title: "Teams and agent handoff",
      summary:
        "I designed the team plan, where a manager sets one policy for every engineer's coding agents, and prototyped agent-to-agent handoff.",
      detail:
        "Our revenue path runs through teams: one manager, one policy, every engineer's coding agents. I wrote the Teams PRD and spec: a shared policy across members' ArmorClaude and ArmorCodex, an activity view, and alerts when an agent's action is held. The first slice is in build. I also prototyped Handoff, which lets one developer's coding agent pass in-progress work to a teammate's agent. The first real agent-to-agent handoff ran on December 1, 2026.",
      homeLinks: [{ label: "How I designed Teams", href: `${workHref}#${teamsId}` }],
      resources: [],
    },
    {
      id: sdkId,
      title: "SDK documentation",
      summary:
        "I rebuilt the Python and TypeScript SDK docs around five steps to a first governed tool call.",
      detail:
        "I audited the SDK docs the way a new developer meets them. They started at step four of a ten-step journey, skipped sessions and the three enforcement modes, and described unreleased builds. Both Install SDK buttons led to a 404. I wrote the build spec and reorganized Python and TypeScript onboarding into five steps to a first governed tool call. We shipped the revamp to the development docs and checked it against the SDK developers could install. I also set one wording rule: the model proposes the plan, and the SDK captures it.",
      homeLinks: [{ label: "How I rebuilt the docs", href: `${workHref}#${sdkId}` }],
      resources: [{ ...sdk, label: "Explore the public SDK reference" }],
    },
    {
      id: cookbookId,
      title: "ArmorIQ Cookbook",
      summary:
        "I created an open-source library of runnable examples, from the recipe standard to the CI and the site at cookbook.armoriq.ai.",
      detail:
        "When I audited our 145 GitHub repositories, ArmorIQ had no runnable examples. I set the bar for a recipe: one real developer problem, one ArmorIQ capability, runnable end to end in under 15 minutes. Then I built the platform in three days across 28 pull requests: a recipe schema, a validator, CI checks, an official allowlist, and a recipe browser in the ArmorIQ design system. Recipes cover Google ADK, LangChain, CrewAI, Strands, MCP servers and Postgres in Python and TypeScript, and outside developers can contribute their own. My Google ADK ops copilot is an official recipe. It walks through allow, hold and block, including a support ticket carrying a prompt injection.",
      homeLinks: [{ label: "How I built the Cookbook", href: `${workHref}#${cookbookId}` }],
      resources: [cookbookSite, cookbook, opsCopilot],
    },
    {
      id: "developer-relations",
      title: "Developer relations across India",
      detail:
        "I built ArmorIQ’s developer program across India with universities and developer communities. I ran hackathons and gave technical talks, including an SDK build at StackFlow in Hyderabad and a talk at Microsoft’s Bengaluru office. Working with developers at these events showed me where they got stuck and what we needed to fix in onboarding and documentation. I launched a Discord early-tester program to keep getting feedback after the events.",
      homeLinks: [],
      resources: [{ label: "Community work", href: "/community" }],
    },
    {
      id: "operating-system",
      title: "How I run the function",
      detail:
        "Developer products runs on two people, with AI agents doing much of the building. I write the specs. Claude builds and tests recipes, drafts docs and prepares pull requests, and our DevRel lead and I review and ship. Twice a week, an agent scan reviews new coding agents and frameworks, and each one gets a verdict: build, experiment, watch or ignore. A go-to-market system holds every public claim to a truth check before it goes out. The weekly review tracks two numbers: active developers and how fast new developers reach their first verified intent.",
      homeLinks: [],
      resources: [],
    },
    {
      id: "intent-gym",
      title: "Intent Gym",
      detail:
        "I proposed evaluating whether an agent's actions match the task it was given. That idea became Intent Gym. I lead the work with engineers: defining what counts as a match, and running evaluations to find where agent behavior drifts from the task.",
      homeLinks: [],
      resources: [],
    },
  ],
};
