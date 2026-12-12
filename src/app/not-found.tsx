import { Panel } from "@ianthina/ui";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="hub-doc">
      <Panel title="Not found" meta="404">
        <div className="hub-doc-body">
          <p>That route is not part of the Ianthina hub.</p>
          <p>
            <Link href="/">Return home</Link>
            {" · "}
            <Link href="/about">About</Link>
          </p>
        </div>
      </Panel>
    </div>
  );
}
