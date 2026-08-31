import { Agent, fetch as undiciFetch } from "undici";
import {
  applySafeSettingsPatch,
  assertMutationAllowed,
  redactSecrets,
} from "./security.js";
import type { LuckyClientOptions, LuckyRequest } from "./types.js";

export class LuckyClient {
  readonly baseUrl: URL;
  readonly timeoutMs: number;
  readonly tlsVerify: boolean;
  #openToken: string;
  #dispatcher: Agent;

  constructor(options: LuckyClientOptions) {
    this.baseUrl = new URL(
      options.baseUrl.endsWith("/") ? options.baseUrl : `${options.baseUrl}/`,
    );
    if (!/^https?:$/.test(this.baseUrl.protocol))
      throw new Error("LUCKY_BASE_URL must use http:// or https://.");
    if (!options.openToken) throw new Error("LUCKY_OPEN_TOKEN is required.");
    this.#openToken = options.openToken;
    this.timeoutMs = options.timeoutMs ?? 15_000;
    this.tlsVerify = options.tlsVerify ?? true;
    this.#dispatcher = new Agent({
      connect: { rejectUnauthorized: this.tlsVerify },
    });
  }

  async request(request: LuckyRequest): Promise<unknown> {
    return this.#request(request, true, true);
  }

  async updateSafeSettings(patch: unknown): Promise<unknown> {
    const current = await this.#request(
      { method: "GET", path: "/api/baseconfigure" },
      true,
      false,
    );
    const merged = applySafeSettingsPatch(current, patch);
    return this.#request(
      { method: "PUT", path: "/api/baseconfigure", body: merged },
      false,
      true,
    );
  }

  async #request(
    request: LuckyRequest,
    enforceSecurity: boolean,
    redactResponse: boolean,
  ): Promise<unknown> {
    const path = request.path.startsWith("/")
      ? request.path.slice(1)
      : request.path;
    const url = new URL(path, this.baseUrl);
    if (url.origin !== this.baseUrl.origin)
      throw new Error("Cross-origin Lucky API requests are not allowed.");
    for (const [key, value] of Object.entries(request.query ?? {})) {
      if (value !== undefined && value !== null)
        url.searchParams.set(key, String(value));
    }
    if (enforceSecurity)
      assertMutationAllowed(request.method, `/${path}`, request.body);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      const response = await undiciFetch(url, {
        method: request.method,
        headers: {
          accept: "application/json, text/plain, */*",
          openToken: this.#openToken,
          ...(request.body === undefined
            ? {}
            : { "content-type": "application/json" }),
        },
        body:
          request.body === undefined ? undefined : JSON.stringify(request.body),
        signal: controller.signal,
        dispatcher: this.#dispatcher,
      });
      const contentType = response.headers.get("content-type") ?? "";
      let payload: unknown;
      if (request.responseType === "binary") {
        payload = {
          contentType,
          base64: Buffer.from(await response.arrayBuffer()).toString("base64"),
        };
      } else if (contentType.includes("json")) {
        payload = await response.json();
      } else {
        payload = await response.text();
      }
      if (!response.ok)
        throw new Error(
          `Lucky API ${response.status}: ${JSON.stringify(redactSecrets(payload))}`,
        );
      return redactResponse ? redactSecrets(payload) : payload;
    } finally {
      clearTimeout(timeout);
    }
  }
}
