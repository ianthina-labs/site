function envOrHash(value: string | undefined): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : "#";
}

export const appUrls = {
  app: envOrHash(process.env.NEXT_PUBLIC_APP_URL),
  sunset: envOrHash(process.env.NEXT_PUBLIC_SUNSET_URL),
  scan: envOrHash(process.env.NEXT_PUBLIC_SCAN_URL),
  migrate: envOrHash(process.env.NEXT_PUBLIC_MIGRATE_URL),
  vault: envOrHash(process.env.NEXT_PUBLIC_VAULT_URL),
  guard: envOrHash(process.env.NEXT_PUBLIC_GUARD_URL),
} as const;

export type AppUrlKey = keyof typeof appUrls;
