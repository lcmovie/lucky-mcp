import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from "node:http";
import { afterEach, describe, expect, it } from "vitest";
import { LuckyClient } from "../src/client.js";

const servers: Array<ReturnType<typeof createServer>> = [];
afterEach(async () =>
  Promise.all(
    servers
      .splice(0)
      .map(
        (server) =>
          new Promise<void>((resolve) => server.close(() => resolve())),
      ),
  ),
);

async function mockLucky(
  handler: (request: IncomingMessage, response: ServerResponse) => void,
) {
  const server = createServer(handler);
  servers.push(server);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string")
    throw new Error("No mock address");
  return `http://127.0.0.1:${address.port}`;
}

describe("LuckyClient", () => {
  it("sends OpenToken only in the openToken header and redacts response secrets", async () => {
    const baseUrl = await mockLucky((request, response) => {
      expect(request.headers.opentoken).toBe(
        "12345678901234567890123456789012",
      );
      expect(request.url).not.toContain("openToken");
      response.setHeader("content-type", "application/json");
      response.end(
        JSON.stringify({ ret: 0, OpenToken: "must-not-leak", value: 7 }),
      );
    });
    const client = new LuckyClient({
      baseUrl,
      openToken: "12345678901234567890123456789012",
    });
    await expect(
      client.request({ method: "GET", path: "/api/info" }),
    ).resolves.toEqual({ ret: 0, OpenToken: "[REDACTED]", value: 7 });
  });

  it("rejects cross-origin paths and protected mutations before sending", async () => {
    const client = new LuckyClient({
      baseUrl: "http://127.0.0.1:9",
      openToken: "token",
    });
    await expect(
      client.request({ method: "GET", path: "https://evil.example/api/info" }),
    ).rejects.toThrow(/Cross-origin/);
    await expect(
      client.request({
        method: "PUT",
        path: "/api/baseconfigure",
        body: { OpenToken: "new" },
      }),
    ).rejects.toThrow(/Protected/);
  });
});
