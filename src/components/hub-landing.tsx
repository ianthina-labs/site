"use client";

import {
  ConstructionSpiral,
  Footer,
  HowItWorks,
  ProductsTable,
  ReadoutStrip,
  Shell,
  StatNumeral,
} from "@ianthina/ui";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { isChildAppPath } from "@/lib/site";

/** Structural hub landing — hero direction deferred to UI package. */
export function HubLanding() {
  const router = useRouter();

  const onNavigate = useCallback(
    (href: string) => {
      if (isChildAppPath(href)) {
        window.location.assign(href);
        return;
      }
      router.push(href);
    },
    [router],
  );

  return (
    <div className="ia-landing">
      <div className="ia-landing-hero">
        <div className="ia-landing-copy">
          <div className="ia-meta">ianthina labs</div>
          <div className="hub-hero-title-row">
            <Shell size={36} />
            <h1>Quantum-safe accounts for Monad</h1>
          </div>
          <p>
            Precision tooling for hybrid signatures (ECDSA + ML-DSA-44).
            Exposure is measured; migration is attested; recovery is timed.
          </p>
          <div>
            <div className="ia-meta">example · exposed ECDSA EOAs (sample)</div>
            <StatNumeral variant="editorial" size="hero">
              128
            </StatNumeral>
          </div>
        </div>
        <div className="ia-landing-art">
          <ConstructionSpiral />
        </div>
      </div>

      <ReadoutStrip />

      <div className="ia-landing-section">
        <div className="ia-meta">directory</div>
        <h2>Products</h2>
        <ProductsTable onNavigate={onNavigate} />
      </div>

      <div className="ia-landing-section">
        <div className="ia-meta">schematic</div>
        <h2>How it works</h2>
        <HowItWorks />
      </div>

      <Footer />
    </div>
  );
}
