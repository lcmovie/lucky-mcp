import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import * as z from "zod/v4";
import { catalog, findEndpoint, listEndpoints } from "./catalog.js";
import { LuckyClient } from "./client.js";
import type { ApiEndpoint, HttpMethod } from "./types.js";

const JsonObject = z.record(z.string(), z.unknown());
const HttpMethodSchema = z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"]);

function result(value: unknown) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }],
  };
}

function endpointSummary(endpoint: ApiEndpoint) {
  return {
    id: endpoint.id,
    module: endpoint.module,
    method: endpoint.method,
    path: endpoint.path,
    sideEffect: endpoint.sideEffect,
    request: endpoint.request,
    response: endpoint.response,
    version: `${endpoint.firstSeen}..${endpoint.lastVerified}`,
    verification: endpoint.verification,
  };
}

export function createServer(client: LuckyClient): McpServer {
  const server = new McpServer({ name: "lucky-mcp", version: "0.1.0" });

  server.registerTool(
    "lucky_status",
    {
      title: "Lucky status",
      description:
        "Read the Lucky version, system information, and enabled module list.",
      inputSchema: {},
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async () =>
      result({
        version: await client.request({ method: "GET", path: "/version" }),
        info: await client.request({ method: "GET", path: "/api/info" }),
        modules: await client.request({
          method: "GET",
          path: "/api/modules/list",
        }),
      }),
  );

  server.registerTool(
    "lucky_api_catalog",
    {
      title: "Lucky API catalog",
      description:
        "List APIs discovered from the Lucky 3.0.0 web frontend. Filter by module or side-effect level before using lucky_api_call.",
      inputSchema: {
        module: z.string().optional(),
        sideEffect: z.enum(["read", "write", "delete"]).optional(),
        limit: z.number().int().min(1).max(500).default(200),
      },
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ module, sideEffect, limit }) =>
      result({
        total: listEndpoints(module, sideEffect).length,
        endpoints: listEndpoints(module, sideEffect)
          .slice(0, limit)
          .map(endpointSummary),
      }),
  );

  server.registerTool(
    "lucky_api_describe",
    {
      title: "Describe Lucky API",
      description: "Describe one cataloged Lucky endpoint by catalog id.",
      inputSchema: { id: z.string() },
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ id }) => {
      const endpoint = catalog.find((entry) => entry.id === id);
      if (!endpoint) throw new Error(`Unknown Lucky API catalog id: ${id}`);
      return result(endpoint);
    },
  );

  server.registerTool(
    "lucky_api_call",
    {
      title: "Call cataloged Lucky API",
      description:
        "Call any API present in the versioned catalog. Arbitrary URLs are rejected. Account, password, and OpenToken mutations are blocked in code; all other Lucky functions are available.",
      inputSchema: {
        method: HttpMethodSchema,
        path: z.string().startsWith("/"),
        query: JsonObject.optional(),
        body: z.unknown().optional(),
        responseType: z.enum(["json", "text", "binary"]).optional(),
      },
      annotations: {
        readOnlyHint: false,
        destructiveHint: true,
        idempotentHint: false,
        openWorldHint: false,
      },
    },
    async ({ method, path, query, body, responseType }) => {
      const endpoint = findEndpoint(method as HttpMethod, path);
      if (!endpoint)
        throw new Error(
          `Endpoint is not in the Lucky 3.0.0 catalog: ${method} ${path}`,
        );
      if (endpoint.request === "multipart")
        throw new Error(
          "This endpoint requires multipart upload; use a dedicated upload tool when available.",
        );
      return result(
        await client.request({
          method: method as HttpMethod,
          path,
          query,
          body,
          responseType,
        }),
      );
    },
  );

  registerCrudTools(server, client);

  server.registerTool(
    "lucky_get_settings",
    {
      title: "Get Lucky settings",
      description:
        "Read Lucky base settings. Secret values are always redacted.",
      inputSchema: {},
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async () =>
      result(
        await client.request({ method: "GET", path: "/api/baseconfigure" }),
      ),
  );

  server.registerTool(
    "lucky_update_settings",
    {
      title: "Safely update Lucky settings",
      description:
        "Merge a partial patch into Lucky base settings while preserving and prohibiting changes to the admin account, admin password, and OpenToken fields.",
      inputSchema: { patch: JsonObject },
      annotations: {
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ patch }) => result(await client.updateSafeSettings(patch)),
  );

  return server;
}

function registerCrudTools(server: McpServer, client: LuckyClient): void {
  const resources = [
    {
      name: "port_forward",
      listPath: "/api/portforwards",
      itemPath: "/api/portforward",
      keyInQuery: true,
    },
    {
      name: "web_service",
      listPath: "/api/webservice/rules",
      itemPath: "/api/webservice/rules",
      updatePath: "/api/webservice/rule/{key}",
      deletePath: "/api/webservice/rule/{key}",
    },
    {
      name: "ddns",
      listPath: "/api/ddnstasklist",
      itemPath: "/api/ddns",
      keyInQuery: true,
    },
    {
      name: "certificate",
      listPath: "/api/ssl",
      itemPath: "/api/ssl",
      updatePath: "/api/ssl/{key}",
      deletePath: "/api/ssl/{key}",
    },
    {
      name: "stun_rule",
      listPath: "/api/stunrulelist",
      itemPath: "/api/stunrule",
      keyInQuery: true,
    },
  ] as const;

  for (const resource of resources) {
    server.registerTool(
      `lucky_list_${resource.name}s`,
      {
        description: `List Lucky ${resource.name.replaceAll("_", " ")} objects.`,
        inputSchema: {},
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      async () =>
        result(
          await client.request({ method: "GET", path: resource.listPath }),
        ),
    );

    server.registerTool(
      `lucky_create_${resource.name}`,
      {
        description: `Create a Lucky ${resource.name.replaceAll("_", " ")} using the native Lucky JSON object.`,
        inputSchema: { value: JsonObject },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false,
        },
      },
      async ({ value }) =>
        result(
          await client.request({
            method: "POST",
            path: resource.itemPath,
            body: value,
          }),
        ),
    );

    server.registerTool(
      `lucky_update_${resource.name}`,
      {
        description: `Update a Lucky ${resource.name.replaceAll("_", " ")} using its key and complete native Lucky JSON object.`,
        inputSchema: { key: z.string(), value: JsonObject },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      async ({ key, value }) =>
        result(
          await client.request({
            method: "PUT",
            path:
              "updatePath" in resource
                ? resource.updatePath.replace("{key}", encodeURIComponent(key))
                : resource.itemPath,
            query:
              "keyInQuery" in resource && resource.keyInQuery
                ? { key }
                : undefined,
            body: value,
          }),
        ),
    );

    server.registerTool(
      `lucky_delete_${resource.name}`,
      {
        description: `Delete a Lucky ${resource.name.replaceAll("_", " ")} by key.`,
        inputSchema: { key: z.string() },
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      async ({ key }) =>
        result(
          await client.request({
            method: "DELETE",
            path:
              "deletePath" in resource
                ? resource.deletePath.replace("{key}", encodeURIComponent(key))
                : resource.itemPath,
            query:
              "keyInQuery" in resource && resource.keyInQuery
                ? { key }
                : undefined,
          }),
        ),
    );
  }
}
