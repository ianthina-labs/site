"use client";

import {
  Badge,
  Logo,
  Toolbar,
  ToolbarGroup,
  ToolbarSpacer,
  Window,
} from "@ianthina/ui";
import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";
import { UiLink } from "./ui-link";

const nav = [
  { href: "/#products", label: "Products" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-frame">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Window
        className="site-window"
        showTrafficLights
        title={
          <Link href="/" className="site-title-link" aria-label={siteConfig.name}>
            <Logo variant="lockup" size={22} tone="auto" />
          </Link>
        }
        toolbar={
          <Toolbar className="site-toolbar" aria-label="Primary">
            <ToolbarGroup className="site-nav">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="site-nav-link">
                  {item.label}
                </Link>
              ))}
            </ToolbarGroup>
            <ToolbarSpacer />
            <ToolbarGroup className="site-toolbar-actions">
              <Badge tone="warning">Testnet · unaudited</Badge>
              <ThemeToggle />
              <UiLink href={siteConfig.docs} variant="ghost" size="sm" external>
                Docs
              </UiLink>
              <UiLink href={siteConfig.github} variant="secondary" size="sm" external>
                GitHub
              </UiLink>
            </ToolbarGroup>
          </Toolbar>
        }
      >
        <div id="main" className="site-main">
          {children}
        </div>
      </Window>
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="site-footer-brand">
            <Logo variant="mark" size={28} tone="auto" />
            <div>
              <p className="site-footer-title">{siteConfig.name}</p>
              <p className="site-footer-copy">
                Bridge and tooling for Monad&apos;s path to quantum-resistant
                accounts — not a competitor to native chain support.
              </p>
            </div>
          </div>
          <div className="site-footer-links">
            <a href={siteConfig.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={siteConfig.docs} target="_blank" rel="noopener noreferrer">
              Docs
            </a>
            <Link href="/about">About</Link>
            <Link href="/#notice">Testnet notice</Link>
          </div>
          <p className="site-footer-legal">
            © {new Date().getFullYear()} {siteConfig.name}. Software is
            experimental, unaudited, and Monad testnet only (chain{" "}
            {siteConfig.chain.id}).
          </p>
        </div>
      </footer>
    </div>
  );
}
