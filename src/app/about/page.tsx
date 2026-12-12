import type { Metadata } from "next";
import { ListCard, Panel } from "@ianthina/ui";
import { MonoEllipsis } from "@/components/mono-ellipsis";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ianthina Labs builds the hub and tooling layer for quantum-safe accounts on Monad — bridge and instrumentation, not a competing chain standard.",
  alternates: { canonical: "/about" },
};

const SAMPLE = "0x71C7656EC7ab88b098defB751B7401B5f6d8976F";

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

          <dl className="hub-doc-facts hub-doc-facts--desktop">
            <div>
              <dt>GitHub</dt>
              <dd>
                <a href={siteConfig.github}>
                  {siteConfig.github.replace("https://", "")}
                </a>
              </dd>
            </div>
            <div>
              <dt>Docs</dt>
              <dd>
                <a href={siteConfig.docs}>
                  {siteConfig.docs.replace("https://", "")}
                </a>
              </dd>
            </div>
            <div>
              <dt>License</dt>
              <dd>Apache-2.0</dd>
            </div>
            <div>
              <dt>Sample</dt>
              <dd>
                <MonoEllipsis value={SAMPLE} />
              </dd>
            </div>
          </dl>

          <div className="ia-list-card-stack hub-doc-cards">
            <ListCard
              title="GitHub"
              subtitle={siteConfig.github.replace("https://", "")}
              meta="lab"
              trailing={
                <a className="hub-card-link" href={siteConfig.github}>
                  Open
                </a>
              }
            />
            <ListCard
              title="Docs"
              subtitle={siteConfig.docs.replace("https://", "")}
              meta="docs"
              trailing={
                <a className="hub-card-link" href={siteConfig.docs}>
                  Open
                </a>
              }
            />
            <ListCard title="License" subtitle="Apache-2.0" meta="legal" />
            <ListCard
              title="Sample address"
              subtitle={`${SAMPLE.slice(0, 6)}…${SAMPLE.slice(-4)}`}
              meta="read-only"
            />
          </div>
        </div>
      </Panel>
    </div>
  );
}
