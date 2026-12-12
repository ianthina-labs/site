"use client";

import { useEffect, useState } from "react";

/** Matches @ianthina/ui HubShell mobile breakpoint (< 768px). */
export function useIsMobile(query = "(max-width: 767px)") {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [query]);

  return mobile;
}
