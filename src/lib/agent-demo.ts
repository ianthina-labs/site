import type { AgentMessage, ToolStep } from "@ianthina/ui";

export const INTENT_SUGGESTIONS = [
  { id: "scan", label: "scan vitalik.eth" },
  { id: "migrate", label: "migrate my 3 wallets to hybrid" },
  { id: "guard", label: "give my trading bot $500/day on Guard" },
] as const;

export const INTENT_MENTIONS = [
  {
    id: "vitalik",
    kind: "ens" as const,
    label: "vitalik.eth",
    value: "vitalik.eth",
  },
  {
    id: "treasury",
    kind: "address" as const,
    label: "treasury",
    value: "0x71C7…9A3E",
  },
  {
    id: "ops-bot",
    kind: "agent" as const,
    label: "ops-bot",
    value: "ops-bot",
  },
];

export const INTENT_SLASH = [
  { id: "scan", label: "scan", description: "Quantum exposure inventory" },
  { id: "migrate", label: "migrate", description: "EOA → hybrid account" },
  { id: "guard", label: "guard", description: "Agent spend policy" },
  { id: "vault", label: "vault", description: "Treasury queue" },
  { id: "sunset", label: "sunset", description: "Recovery window" },
  { id: "app", label: "app", description: "Open Account" },
];

export type AgentRunState = {
  intent: string;
  progress: number;
  reasoning: string;
  messages: AgentMessage[];
  steps: ToolStep[];
  planTitle: string;
  planSummary: string;
  beforeScore: number;
  afterScore: number;
  costLabel: string;
  riskLabel: string;
  gasLabel: string;
  snippetJson: string;
  snippetMcp: string;
  approved: boolean;
  simulated: boolean;
  needsWallet: boolean;
};

export function buildAgentRun(intent: string): AgentRunState {
  const lower = intent.toLowerCase();
  const isScan = lower.includes("scan");
  const isGuard = lower.includes("guard") || lower.includes("bot");

  if (isScan) {
    return {
      intent,
      progress: 0.62,
      reasoning:
        "Resolving ENS → inventorying signature schemes → scoring quantum exposure.",
      messages: [
        { id: "u1", role: "user", content: intent },
        {
          id: "a1",
          role: "agent",
          content:
            "Read-only scan — paste an address or ENS. Connect is only needed to migrate or create accounts.",
        },
      ],
      steps: [
        { id: "s1", label: "resolve ENS", status: "done", durationMs: 240 },
        {
          id: "s2",
          label: "inventory schemes",
          status: "done",
          durationMs: 910,
          args: { target: "vitalik.eth" },
        },
        {
          id: "s3",
          label: "score exposure",
          status: "running",
          detail: "ECDSA share vs hybrid",
        },
        { id: "s4", label: "await approval", status: "awaiting" },
      ],
      planTitle: "Scan exposure report",
      planSummary:
        "Inventory signature schemes and compute an exposure index. No signatures required.",
      beforeScore: 41,
      afterScore: 41,
      costLabel: "0 MON",
      riskLabel: "none",
      gasLabel: "—",
      snippetJson: JSON.stringify(
        { intent: "scan", target: "vitalik.eth", phase: "plan" },
        null,
        2,
      ),
      snippetMcp: `tools.call("scan.audit", {\n  target: "vitalik.eth",\n  chain: "monad-testnet"\n})`,
      approved: false,
      simulated: false,
      needsWallet: false,
    };
  }

  if (isGuard) {
    return {
      intent,
      progress: 0.48,
      reasoning:
        "Drafting spend policy for ops-bot. Kill switch stays human-gated.",
      messages: [
        { id: "u1", role: "user", content: intent },
        {
          id: "a1",
          role: "agent",
          content:
            "Policy drafted. Simulate freely — Approve & sign creates the guard account.",
        },
      ],
      steps: [
        { id: "s1", label: "parse policy", status: "done", durationMs: 180 },
        { id: "s2", label: "simulate limits", status: "done", durationMs: 640 },
        { id: "s3", label: "build guard tx", status: "running" },
        { id: "s4", label: "await signature", status: "awaiting" },
      ],
      planTitle: "Guard spend policy",
      planSummary:
        "Cap ops-bot at $500/day with allowlisted targets. Human approval required to seal.",
      beforeScore: 52,
      afterScore: 81,
      costLabel: "0.04 MON",
      riskLabel: "medium",
      gasLabel: "~95k",
      snippetJson: JSON.stringify(
        {
          intent: "guard.policy",
          agent: "ops-bot",
          dailyCapUsd: 500,
          phase: "plan",
        },
        null,
        2,
      ),
      snippetMcp: `tools.call("guard.setPolicy", {\n  agent: "ops-bot",\n  dailyCapUsd: 500,\n  chain: "monad-testnet"\n})`,
      approved: false,
      simulated: false,
      needsWallet: true,
    };
  }

  return {
    intent,
    progress: 0.45,
    reasoning:
      "Comparing ECDSA-only EOAs against hybrid Account blueprint. Simulate freely — Approve & sign is the only gated step.",
    messages: [
      { id: "u1", role: "user", content: intent },
      {
        id: "a1",
        role: "agent",
        content:
          "Agent drafted a plan for 3 wallets. Nothing signs without your explicit approval.",
      },
    ],
    steps: [
      { id: "s1", label: "scan", status: "done", durationMs: 820 },
      { id: "s2", label: "simulate", status: "done", durationMs: 1100 },
      { id: "s3", label: "build tx", status: "running" },
      { id: "s4", label: "await signature", status: "awaiting" },
    ],
    planTitle: "Migrate 3 wallets → hybrid",
    planSummary:
      "Replace ECDSA EOAs with hybrid accounts. Attest recovery. Keep addresses.",
    beforeScore: 39,
    afterScore: 88,
    costLabel: "0.18 MON",
    riskLabel: "low",
    gasLabel: "~210k × 3",
    snippetJson: JSON.stringify(
      { intent: "migrate", wallets: 3, target: "hybrid", phase: "plan" },
      null,
      2,
    ),
    snippetMcp: `tools.call("migrate.plan", {\n  wallets: 3,\n  target: "hybrid",\n  chain: "monad-testnet"\n})`,
    approved: false,
    simulated: false,
    needsWallet: true,
  };
}
