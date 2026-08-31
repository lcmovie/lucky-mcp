import { describe, expect, it } from "vitest";
import { catalog, findEndpoint, listEndpoints } from "../src/catalog.js";

describe("Lucky 3.0.0 API catalog", () => {
  it("contains broad web-console coverage", () => {
    expect(catalog.length).toBeGreaterThan(300);
    for (const module of [
      "ddns",
      "webservice",
      "portforward",
      "stun",
      "ssl",
      "webterminal",
      "cron",
      "ipdb",
      "ipfliter",
    ]) {
      expect(listEndpoints(module).length, module).toBeGreaterThan(0);
    }
  });

  it("matches literal and parameterized endpoints", () => {
    expect(findEndpoint("GET", "/api/portforwards")?.id).toBe(
      "get_api_portforwards",
    );
    expect(findEndpoint("GET", "/api/portforward/example/logs")?.path).toBe(
      "/api/portforward/{param1}/logs",
    );
  });

  it("does not allow uncataloged paths", () => {
    expect(
      findEndpoint("POST", "/api/not-a-real-lucky-endpoint"),
    ).toBeUndefined();
  });
});
