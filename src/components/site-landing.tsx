"use client";

import {
  Footer,
  LandingHeroQuant,
  LandingHowItWorks,
  LandingNav,
  LiveRunSection,
  ProductIndex,
} from "@ianthina/ui";
import { useCallback } from "react";
import { isChildAppPath } from "@/lib/site";

function go(href: string) {
  if (/^https?:\/\//.test(href)) {
    window.open(href, "_blank", "noopener,noreferrer");
    return;
  }
  if (isChildAppPath(href) || href === "/app") {
    window.location.assign(href);
    return;
  }
  window.location.assign(href);
}

/** Composed Swiss Quant landing from @ianthina/ui (playground /landing). */
export function SiteLanding() {
  const onNavigate = useCallback((href: string) => {
    if (href === "/" || href === "/landing") return;
    go(href);
  }, []);

  const onLaunch = useCallback(() => go("/app"), []);
  const onScan = useCallback(() => go("/scan"), []);

  return (
    <div className="ia-landing-page" data-route="/landing">
      <LandingNav onNavigate={onNavigate} onLaunch={onLaunch} />
      <LandingHeroQuant onScan={onScan} onLaunch={onLaunch} />
      <div className="ia-landing-below">
        <LiveRunSection loop onApprove={() => go("/migrate")} />
        <ProductIndex onNavigate={onNavigate} />
        <LandingHowItWorks />
      </div>
      <Footer />
    </div>
  );
}
