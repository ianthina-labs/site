"use client";

import { ListCard } from "@ianthina/ui";
import { siteConfig } from "@/lib/site";

const PRODUCTS = [
  { title: "Account", path: "/app" },
  { title: "Scan", path: "/scan" },
  { title: "Migrate", path: "/migrate" },
  { title: "Vault", path: "/vault" },
  { title: "Guard", path: "/guard" },
  { title: "Sunset", path: "/sunset" },
] as const;

export function HubSettingsCards() {
  return (
    <div className="ia-list-card-stack hub-doc-cards">
      <ListCard
        title="Network"
        subtitle={`${siteConfig.chain.name} · ${siteConfig.chain.id}`}
        meta="fixed"
      />
      <ListCard
        title="Wallet"
        subtitle="Optional — Connect only to sign"
        meta="read-only"
      />
      {PRODUCTS.map((p) => (
        <ListCard
          key={p.path}
          title={p.title}
          subtitle={p.path}
          meta="open"
          trailing={<span className="ia-meta">↗</span>}
          onClick={() => window.location.assign(p.path)}
        />
      ))}
    </div>
  );
}
