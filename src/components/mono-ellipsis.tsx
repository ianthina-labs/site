type MonoEllipsisProps = {
  value: string;
  /** Chars kept on each side when truncating. */
  edge?: number;
  className?: string;
  title?: string;
};

/** Middle-ellipsis for addresses/hashes in Geist Mono. */
export function MonoEllipsis({
  value,
  edge = 4,
  className,
  title,
}: MonoEllipsisProps) {
  const prefix = value.startsWith("0x") ? 2 : 0;
  const short =
    value.length <= edge * 2 + prefix + 1
      ? value
      : `${value.slice(0, edge + prefix)}…${value.slice(-edge)}`;

  return (
    <span
      className={["ia-mono", "hub-mono-ellipsis", className]
        .filter(Boolean)
        .join(" ")}
      title={title ?? value}
    >
      {short}
    </span>
  );
}
