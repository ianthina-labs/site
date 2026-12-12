import type { Metadata } from "next";
import { Panel } from "@ianthina/ui";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ianthina Labs builds the hub and tooling layer for quantum-safe accounts on Monad — bridge and instrumentation, not a competing chain standard.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="hub-doc">
      <Panel title="About the lab" meta="read-only">
        <div className="hub-doc-body">
          <p>
            <strong>Ianthina Labs</strong> is the umbrella.{" "}
            <strong>Ianthina</strong> is the product: hybrid ECDSA + ML-DSA-44
            (FIPS 204) account security for Monad.
          </p>
          <p>
            This site is the default app of the Ianthina microfrontends group —
            the power hub that routes into Account, Scan, Vault, Guard, Migrate,
            and Sunset. Child apps live under their own paths; the hub owns
            landing, docs entry points, and shared navigation.
          </p>
          <p>
            Everything linked today targets {siteConfig.chain.name} (chain{" "}
            {siteConfig.chain.id}). Software is unaudited. Do not use with real
            funds or on mainnet. Ianthina is a bridge and tooling layer around
            Monad&apos;s path to quantum-resistant accounts — not a rival
            standard.
          </p>
          <dl className="hub-doc-facts">
            <div>
              <dt>GitHub</dt>
              <dd>
                <a href={siteConfig.github}>{siteConfig.github.replace("https://", "")}</a>
              </dd>
            </div>
            <div>
              <dt>Docs</dt>
              <dd>
                <a href={siteConfig.docs}>{siteConfig.docs.replace("https://", "")}</a>
              </dd>
            </div>
            <div>
              <dt>License</dt>
              <dd>Apache-2.0</dd>
            </div>
          </dl>
        </div>
      </Panel>
    </div>
  );
}
