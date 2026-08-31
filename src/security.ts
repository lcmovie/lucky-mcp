import type { HttpMethod } from "./types.js";

const forbiddenMutationPaths = [/^\/api\/login$/i];

const forbiddenKeyPatterns = [
  /^adminaccount$/i,
  /^loginpassword$/i,
  /^adminpassword$/i,
  /^oldpassword$/i,
  /^opentoken$/i,
  /^open_token$/i,
  /^opentokenenable$/i,
  /^enableopentoken$/i,
  /^opentokenswitch$/i,
  /^opentokenconfirmed$/i,
];

const redactedKeyPatterns = [
  /password/i,
  /passwd/i,
  /secret/i,
  /token/i,
  /authorization/i,
  /cookie/i,
  /private.?key/i,
];

export class SecurityViolation extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SecurityViolation";
  }
}

export function assertMutationAllowed(
  method: HttpMethod,
  path: string,
  body?: unknown,
): void {
  if (method === "GET") return;
  if (forbiddenMutationPaths.some((pattern) => pattern.test(path))) {
    throw new SecurityViolation(
      "Lucky account, password, 2FA, and OpenToken mutations are permanently disabled.",
    );
  }
  scanForbiddenKeys(body, [], path);
}

function scanForbiddenKeys(
  value: unknown,
  trail: string[] = [],
  path = "/api/baseconfigure",
): void {
  if (!value || typeof value !== "object") return;
  if (Array.isArray(value)) {
    value.forEach((item, index) =>
      scanForbiddenKeys(item, [...trail, String(index)], path),
    );
    return;
  }
  for (const [key, nested] of Object.entries(
    value as Record<string, unknown>,
  )) {
    const isBaseConfig = /^\/api\/(?:base)?configure$/i.test(path);
    const isLuckyOpenToken = /^open_?token/i.test(key);
    if (
      (isBaseConfig || isLuckyOpenToken) &&
      forbiddenKeyPatterns.some((pattern) => pattern.test(key))
    ) {
      throw new SecurityViolation(
        `Protected Lucky authentication field rejected at ${[...trail, key].join(".")}.`,
      );
    }
    scanForbiddenKeys(nested, [...trail, key], path);
  }
}

export function redactSecrets(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(redactSecrets);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).map(([key, nested]) => [
      key,
      redactedKeyPatterns.some((pattern) => pattern.test(key))
        ? "[REDACTED]"
        : redactSecrets(nested),
    ]),
  );
}

export function applySafeSettingsPatch(
  current: unknown,
  patch: unknown,
): unknown {
  scanForbiddenKeys(patch);
  return deepMerge(current, patch);
}

function deepMerge(current: unknown, patch: unknown): unknown {
  if (!patch || typeof patch !== "object" || Array.isArray(patch)) return patch;
  const base =
    current && typeof current === "object" && !Array.isArray(current)
      ? (current as Record<string, unknown>)
      : {};
  return Object.fromEntries(
    [
      ...new Set([
        ...Object.keys(base),
        ...Object.keys(patch as Record<string, unknown>),
      ]),
    ].map((key) => {
      const patchObject = patch as Record<string, unknown>;
      return [
        key,
        Object.hasOwn(patchObject, key)
          ? deepMerge(base[key], patchObject[key])
          : base[key],
      ];
    }),
  );
}
