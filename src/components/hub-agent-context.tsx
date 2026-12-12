"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { buildAgentRun, type AgentRunState } from "@/lib/agent-demo";

type HubAgentContextValue = {
  run: AgentRunState | null;
  dockOpen: boolean;
  setDockOpen: (open: boolean) => void;
  startIntent: (intent: string) => void;
  simulate: () => void;
  approve: () => { ok: boolean; reason?: string };
  clear: () => void;
  subject: string;
  setSubject: (value: string) => void;
  walletConnected: boolean;
  connectWallet: () => void;
  disconnectWallet: () => void;
};

const HubAgentContext = createContext<HubAgentContextValue | null>(null);

export function useHubAgent() {
  const ctx = useContext(HubAgentContext);
  if (!ctx) throw new Error("useHubAgent must be used within HubAgentProvider");
  return ctx;
}

export function HubAgentProvider({ children }: { children: ReactNode }) {
  const [run, setRun] = useState<AgentRunState | null>(null);
  const [dockOpen, setDockOpen] = useState(true);
  const [subject, setSubject] = useState("");
  const [walletConnected, setWalletConnected] = useState(false);

  const startIntent = useCallback((intent: string) => {
    const next = buildAgentRun(intent);
    setRun(next);
    setDockOpen(true);
  }, []);

  const simulate = useCallback(() => {
    setRun((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        simulated: true,
        progress: Math.min(0.85, prev.progress + 0.2),
        steps: prev.steps.map((step) =>
          step.status === "running"
            ? {
                ...step,
                status: "done" as const,
                durationMs: step.durationMs ?? 400,
              }
            : step.id === "s4"
              ? { ...step, status: "awaiting" as const }
              : step,
        ),
        messages: [
          ...prev.messages,
          {
            id: `sim-${Date.now()}`,
            role: "agent" as const,
            content:
              "Simulation complete. Review the plan, then Approve & sign.",
          },
        ],
      };
    });
  }, []);

  const approve = useCallback(() => {
    if (!run) return { ok: false, reason: "No active plan" };
    if (run.needsWallet && !walletConnected) {
      return {
        ok: false,
        reason:
          "Connect a wallet to Approve & sign. Read-only steps stay wallet-optional.",
      };
    }
    setRun({
      ...run,
      approved: true,
      progress: 1,
      steps: run.steps.map((step) => ({
        ...step,
        status: "done" as const,
        durationMs: step.durationMs ?? 120,
      })),
      messages: [
        ...run.messages,
        {
          id: `ok-${Date.now()}`,
          role: "agent",
          content: "Seal complete. Chambers filled.",
        },
      ],
    });
    return { ok: true };
  }, [run, walletConnected]);

  const clear = useCallback(() => setRun(null), []);
  const connectWallet = useCallback(() => setWalletConnected(true), []);
  const disconnectWallet = useCallback(() => setWalletConnected(false), []);

  const value = useMemo(
    () => ({
      run,
      dockOpen,
      setDockOpen,
      startIntent,
      simulate,
      approve,
      clear,
      subject,
      setSubject,
      walletConnected,
      connectWallet,
      disconnectWallet,
    }),
    [
      run,
      dockOpen,
      startIntent,
      simulate,
      approve,
      clear,
      subject,
      walletConnected,
      connectWallet,
      disconnectWallet,
    ],
  );

  return (
    <HubAgentContext.Provider value={value}>{children}</HubAgentContext.Provider>
  );
}
