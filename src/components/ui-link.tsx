"use client";

import { buttonVariants, type ButtonProps } from "@ianthina/ui";
import Link from "next/link";
import type { ReactNode } from "react";

type CommonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  external?: boolean;
};

function cx(...parts: Array<string | undefined | false>) {
  return parts.filter(Boolean).join(" ");
}

export function UiLink({
  href,
  children,
  className,
  variant = "primary",
  size = "md",
  external,
}: CommonProps) {
  const isHash = href === "#";
  const isExternal =
    external ?? (/^https?:\/\//.test(href) || href.startsWith("mailto:"));
  const classes = cx(buttonVariants({ variant, size }), className);

  if (isHash) {
    return (
      <span
        className={classes}
        aria-disabled="true"
        title="App URL not configured yet"
        style={{ opacity: 0.55, pointerEvents: "none" }}
      >
        {children}
      </span>
    );
  }

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
