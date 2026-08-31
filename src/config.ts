export function loadConfig() {
  const baseUrl = process.env.LUCKY_BASE_URL?.trim();
  const openToken = process.env.LUCKY_OPEN_TOKEN?.trim();
  if (!baseUrl) throw new Error("LUCKY_BASE_URL is required.");
  if (!openToken) throw new Error("LUCKY_OPEN_TOKEN is required.");
  const timeoutMs = Number(process.env.LUCKY_TIMEOUT_MS ?? "15000");
  if (!Number.isFinite(timeoutMs) || timeoutMs < 1000)
    throw new Error("LUCKY_TIMEOUT_MS must be at least 1000.");
  return {
    baseUrl,
    openToken,
    timeoutMs,
    tlsVerify: !/^(false|0|no)$/i.test(process.env.LUCKY_TLS_VERIFY ?? "true"),
  };
}
