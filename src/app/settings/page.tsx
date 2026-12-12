import type { Metadata } from "next";
import { Panel } from "@ianthina/ui";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Settings",
  description: "Hub preferences. Read-only for now — no wallet required.",
  alternates: { canonical: "/settings" },
};

export default function SettingsPage() {
  return (
    <div className="hub-doc">
      <Panel title="Settings" meta="hub · read-only">
        <div className="hub-doc-body">
          <p>
            Hub settings are intentionally light. Theme toggles from the top bar
            (LT / DK). Network is fixed to {siteConfig.chain.name} (chain{" "}
            {siteConfig.chain.id}) until mainnet is ready.
          </p>
          <p>
            Connecting a wallet is optional on this hub. Product surfaces that
            need signing live in the child apps under{" "}
            <span className="ia-mono">/app</span>,{" "}
            <span className="ia-mono">/scan</span>,{" "}
            <span className="ia-mono">/vault</span>,{" "}
            <span className="ia-mono">/guard</span>,{" "}
            <span className="ia-mono">/migrate</span>, and{" "}
            <span className="ia-mono">/sunset</span>.
          </p>
        </div>
      </Panel>
    </div>
  );
}
