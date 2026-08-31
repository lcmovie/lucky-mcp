import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { afterEach, describe, expect, it } from "vitest";
import { LuckyClient } from "../src/client.js";
import { createServer } from "../src/server.js";

const closers: Array<() => Promise<void>> = [];
afterEach(async () => Promise.all(closers.splice(0).map((close) => close())));

describe("MCP protocol", () => {
  it("lists convenience tools and serves the versioned API catalog", async () => {
    const lucky = new LuckyClient({
      baseUrl: "http://127.0.0.1:9",
      openToken: "test-token",
    });
    const server = createServer(lucky);
    const client = new Client(
      { name: "lucky-mcp-test", version: "1.0.0" },
      { capabilities: {} },
    );
    const [clientTransport, serverTransport] =
      InMemoryTransport.createLinkedPair();
    await Promise.all([
      server.connect(serverTransport),
      client.connect(clientTransport),
    ]);
    closers.push(
      () => client.close(),
      () => server.close(),
    );

    const tools = await client.listTools();
    const names = tools.tools.map((tool) => tool.name);
    expect(names).toContain("lucky_api_call");
    expect(names).toContain("lucky_list_port_forwards");
    expect(names).toContain("lucky_update_settings");
    expect(names.length).toBeGreaterThan(15);

    const response = await client.callTool({
      name: "lucky_api_catalog",
      arguments: { module: "portforward", limit: 10 },
    });
    expect(response.isError).not.toBe(true);
    expect(JSON.stringify(response.content)).toContain("/api/portforward");
  });
});
