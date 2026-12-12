import type { Metadata } from "next";
import { Panel } from "@ianthina/ui";
import { HubSettingsCards } from "@/components/hub-settings-cards";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Settings",
  description: "Hub preferences. Read-only for now — no wallet required.",
  alternates: { canonical: "/settings" },
};

const PRODUCTS = [
  { title: "Account", path: "/app" },
  { title: "Scan", path: "/scan" },
  { title: "Migrate", path: "/migrate" },
  { title: "Vault", path: "/vault" },
  { title: "Guard", path: "/guard" },
  { title: "Sunset", path: "/sunset" },
] as const;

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
            Connecting a wallet is optional on this hub. Read-only lookups never
            require Connect — signing and account creation do. Product surfaces
            that need signatures live under the child apps below.
          </p>

          <div className="hub-settings-desktop ia-mono">
            {PRODUCTS.map((p) => (
              <div key={p.path}>
                {p.title} · {p.path}
              </div>
            ))}
          </div>

          <HubSettingsCards />
        </div>
      </Panel>
    </div>
  );
}
