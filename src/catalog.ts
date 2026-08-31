import { generatedCatalog } from "./generated-catalog.js";
import type { ApiEndpoint, HttpMethod } from "./types.js";

export const catalog = generatedCatalog;

function templateToRegex(template: string): RegExp {
  const escaped = template
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\\\{[^}]+\\\}/g, "[^/]+");
  return new RegExp(`^${escaped}$`);
}

export function findEndpoint(
  method: HttpMethod,
  path: string,
): ApiEndpoint | undefined {
  return catalog.find(
    (entry) =>
      entry.method === method && templateToRegex(entry.path).test(path),
  );
}

export function listEndpoints(
  module?: string,
  sideEffect?: ApiEndpoint["sideEffect"],
): ApiEndpoint[] {
  return catalog.filter(
    (entry) =>
      (!module || entry.module === module) &&
      (!sideEffect || entry.sideEffect === sideEffect),
  );
}
