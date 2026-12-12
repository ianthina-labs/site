"use client";

import {
  ActionCard,
  AgentDock,
  AgentSnippet,
  HubShell,
  PlanCard,
  WalletButtonUI,
  type IanthinaTheme,
} from "@ianthina/ui";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useState, type ReactNode } from "react";
import {
  INTENT_MENTIONS,
  INTENT_SLASH,
  INTENT_SUGGESTIONS,
} from "@/lib/agent-demo";
import { isChildAppPath } from "@/lib/site";
import { HubAgentProvider, useHubAgent } from "./hub-agent-context";

function HubChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const {
    run,
    dockOpen,
    setDockOpen,
    startIntent,
    simulate,
    approve,
    walletConnected,
    connectWallet,
    disconnectWallet,
  } = useHubAgent();
  const [approveHint, setApproveHint] = useState<string | null>(null);

  const onNavigate = useCallback(
    (href: string) => {
      if (/^https?:\/\//.test(href)) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }
      if (isChildAppPath(href)) {
        window.location.assign(href);
        return;
      }
      router.push(href);
    },
    [router],
  );

  const onApprove = useCallback(() => {
    const result = approve();
    if (!result.ok) {
      setApproveHint(result.reason ?? "Approval blocked");
      return;
    }
    setApproveHint(null);
  }, [approve]);

  return (
    <HubShell
      current={pathname}
      theme={theme as IanthinaTheme}
      onThemeChange={setTheme}
      onNavigate={onNavigate}
      onIntentSubmit={(value) => startIntent(value)}
      intentSuggestions={[...INTENT_SUGGESTIONS]}
      intentMentions={[...INTENT_MENTIONS]}
      intentSlashCommands={[...INTENT_SLASH]}
      agentDockOpen={dockOpen}
      onAgentDockOpenChange={setDockOpen}
      statusLine={
        <span className="ia-meta hub-status-line">
          {run
            ? run.approved
              ? "agent sealed"
              : "agent working"
            : "agent ready"}
        </span>
      }
      walletSlot={
        <WalletButtonUI
          connected={walletConnected}
          address={
            walletConnected
              ? "0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
              : undefined
          }
          displayName={walletConnected ? "demo.eth" : undefined}
          chainLabel="Monad"
          onConnect={connectWallet}
          onOpenAccount={disconnectWallet}
        />
      }
      agentDock={
        run ? (
          <AgentDock
            open={dockOpen}
            onOpenChange={setDockOpen}
            title="hub-agent"
            messages={run.messages}
            reasoningSummary={run.reasoning}
            steps={run.steps}
            progress={run.progress}
            footer={
              <div className="hub-dock-footer">
                <PlanCard
                  title={run.planTitle}
                  summary={run.planSummary}
                  beforeScore={run.beforeScore}
                  afterScore={run.afterScore}
                  costLabel={run.costLabel}
                  riskLabel={run.riskLabel}
                  gasLabel={run.gasLabel}
                  simulating={false}
                  onSimulate={simulate}
                  onApprove={onApprove}
                  onEdit={() => startIntent(run.intent)}
                >
                  <ActionCard
                    title={
                      run.needsWallet ? "Signature gate" : "Read-only seal"
                    }
                    description={
                      run.needsWallet
                        ? walletConnected
                          ? "Wallet connected. Approve & sign seals the plan."
                          : "Approve & sign needs Connect. Simulate stays open."
                        : "No wallet required — paste an address or ENS to continue."
                    }
                    status={
                      run.approved
                        ? "done"
                        : run.simulated
                          ? "ready"
                          : "pending"
                    }
                  />
                  {approveHint ? (
                    <p className="hub-approve-hint" role="status">
                      {approveHint}
                    </p>
                  ) : null}
                </PlanCard>
                <AgentSnippet
                  title="Agent twin"
                  language="mcp"
                  code={run.snippetMcp}
                />
              </div>
            }
          />
        ) : null
      }
    >
      {children}
    </HubShell>
  );
}

/** HubShell chrome for non-landing pages. Landing uses LandingNav instead. */
export function HubProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  if (pathname === "/") {
    return <>{children}</>;
  }

  return (
    <HubAgentProvider>
      <HubChrome>{children}</HubChrome>
    </HubAgentProvider>
  );
}
