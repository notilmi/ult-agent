export function resolveApiUrl(queryApiUrl: string, envApiUrl?: string): string {
  const raw = envApiUrl || queryApiUrl;
  if (!raw) return "";
  if (raw.startsWith("/") && typeof window !== "undefined") {
    return `${window.location.origin}${raw}`;
  }
  return raw;
}
