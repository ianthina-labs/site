"use client";

import {
  HubShell,
  WalletButtonUI,
  type IanthinaTheme,
} from "@ianthina/ui";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useState, type ReactNode } from "react";
import { isChildAppPath } from "@/lib/site";

export function HubProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  const onNavigate = useCallback(
    (href: string) => {
      if (/^https?:\/\//.test(href)) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }
      if (isChildAppPath(href)) {
        window.location.assign(href);
        return;
      }
      router.push(href);
    },
    [router],
  );

  const onThemeChange = useCallback((next: "light" | "dark") => {
    setTheme(next);
  }, []);

  return (
    <HubShell
      current={pathname}
      theme={theme as IanthinaTheme}
      onThemeChange={onThemeChange}
      onNavigate={onNavigate}
      walletSlot={
        <WalletButtonUI
          onConnect={() => {
            /* Hub is read-only; Connect is a visual affordance only. */
          }}
        />
      }
    >
      {children}
    </HubShell>
  );
}
