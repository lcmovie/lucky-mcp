import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const captureDir = path.join(root, ".capture", "frontend");
const outputDir = path.join(root, "api");

const files = (await readdir(captureDir)).filter((name) =>
  name.endsWith(".js"),
);
const entries = new Map();

function moduleFor(apiPath, filename) {
  const first = apiPath.replace(/^\/(?:api\/)?/, "").split("/")[0];
  if (first && !first.includes("${")) return first;
  return filename
    .replace(/^lucky_/, "")
    .replace(/-[A-Za-z0-9_-]+\.js$/, "")
    .toLowerCase();
}

function sideEffectFor(method, apiPath) {
  if (
    method === "DELETE" ||
    /\/(?:delete|clear|cleanup|kill|shutdown|reboot|restore|cancel)(?:\/|$)/i.test(
      apiPath,
    )
  )
    return "delete";
  if (
    method !== "GET" ||
    /\/(?:enable|manualsync|dojobs|trigger|wakeup|flush|download|refresh-ipinfo)(?:\/|$)/i.test(
      apiPath,
    )
  )
    return "write";
  return "read";
}

function normalizeExpression(expression, constants = new Map()) {
  if (expression.startsWith("`")) {
    let parameter = 1;
    const resolved = expression
      .slice(1, -1)
      .replace(/\$\{([^}]+)\}/g, (_match, token) => {
        const name = String(token).trim();
        return constants.get(name) ?? `{param${parameter++}}`;
      });
    return resolved.startsWith("/") ? resolved : null;
  }
  const strings = [...expression.matchAll(/"([^"]*)"/g)].map(
    (match) => match[1],
  );
  if (!strings.length || !strings[0].startsWith("/")) return null;
  let result = strings[0];
  let parameter = 1;
  const tokens = expression.split(/("[^"]*")/).filter(Boolean);
  for (let index = 1; index < tokens.length; index += 1) {
    const token = tokens[index].trim();
    if (!token || token.startsWith(",")) continue;
    if (token.startsWith('"')) {
      result += token.slice(1, -1);
    } else if (token !== "+") {
      result += `{param${parameter++}}`;
    }
  }
  return result.replace(/\{param\d+\}(?=\{param\d+\})/g, "");
}

for (const filename of files) {
  const source = await readFile(path.join(captureDir, filename), "utf8");
  if (!source.includes('url: "/api/') && !source.includes('url: "/version'))
    continue;
  const constants = new Map(
    [
      ...source.matchAll(
        /const\s+([A-Za-z_$][\w$]*)\s*=\s*"(\/(?:api\/)?[^"]*)"/g,
      ),
    ].map((match) => [match[1], match[2]]),
  );
  const requestPattern =
    /url:\s*([^,\n]{1,500}),\s*(?:\n\s*)?method:\s*"(get|post|put|patch|delete)"/gi;
  for (const match of source.matchAll(requestPattern)) {
    const rawExpression = match[1].trim();
    const apiPath = normalizeExpression(rawExpression, constants);
    if (!apiPath) continue;
    const method = match[2].toUpperCase();
    const key = `${method} ${apiPath}`;
    const nearby = source.slice(match.index, match.index + 600);
    const entry = {
      id: `${method.toLowerCase()}_${apiPath
        .replace(/^\//, "")
        .replace(/\{([^}]+)\}/g, "by_$1")
        .replace(/[^a-zA-Z0-9]+/g, "_")
        .replace(/^_|_$/g, "")}`,
      module: moduleFor(apiPath, filename),
      method,
      path: apiPath,
      sourceFile: filename,
      firstSeen: "3.0.0",
      lastVerified: "3.0.0",
      request:
        nearby.includes("FormData") || nearby.includes("multipart/form-data")
          ? "multipart"
          : nearby.includes("data:")
            ? "json"
            : "none-or-query",
      response: nearby.includes('responseType: "blob"') ? "binary" : "json",
      sideEffect: sideEffectFor(method, apiPath),
      verification: "frontend-static",
    };
    entries.set(key, entry);
  }

  const downloadPattern = /\bma\(\s*([^,\n]{1,500}),/g;
  for (const match of source.matchAll(downloadPattern)) {
    const apiPath = normalizeExpression(match[1].trim(), constants);
    if (!apiPath) continue;
    const key = `GET ${apiPath}`;
    entries.set(key, {
      id: `get_${apiPath
        .replace(/^\//, "")
        .replace(/\{([^}]+)\}/g, "by_$1")
        .replace(/[^a-zA-Z0-9]+/g, "_")
        .replace(/^_|_$/g, "")}`,
      module: moduleFor(apiPath, filename),
      method: "GET",
      path: apiPath,
      sourceFile: filename,
      firstSeen: "3.0.0",
      lastVerified: "3.0.0",
      request: "none-or-query",
      response: "binary",
      sideEffect: "read",
      verification: "frontend-static",
    });
  }
}

const catalog = [...entries.values()].sort(
  (a, b) =>
    a.module.localeCompare(b.module) ||
    a.path.localeCompare(b.path) ||
    a.method.localeCompare(b.method),
);
await mkdir(outputDir, { recursive: true });
await writeFile(
  path.join(outputDir, "lucky-3.0.0.json"),
  `${JSON.stringify({ version: "3.0.0", source: "Lucky 3.0.0 web frontend static analysis", endpointCount: catalog.length, endpoints: catalog }, null, 2)}\n`,
);
await writeFile(
  path.join(outputDir, "endpoints.json"),
  `${JSON.stringify(catalog, null, 2)}\n`,
);
await writeFile(
  path.join(root, "src", "generated-catalog.ts"),
  `// Generated by scripts/extract-api-catalog.mjs. Do not edit manually.\nimport type { ApiEndpoint } from "./types.js";\n\nexport const generatedCatalog = ${JSON.stringify(catalog, null, 2)} as unknown as ApiEndpoint[];\n`,
);
const grouped = catalog.reduce((result, entry) => {
  (result[entry.module] ??= []).push(entry);
  return result;
}, {});
const groups = Object.entries(grouped).sort((a, b) => a[0].localeCompare(b[0]));
const markdown = [
  "# Lucky 3.0.0 API 目录",
  "",
  `共收录 **${catalog.length}** 个由 Lucky 3.0.0 网页前端调用的接口定义。动态路径参数以 \`{paramN}\` 表示。`,
  "",
  "状态说明：`frontend-static` 表示已从对应版本前端代码确认；实际实例的模块启用状态和 OpenToken 权限仍需运行时验证。",
  "",
  "| 模块 | 数量 |",
  "|---|---:|",
  ...groups.map(
    ([module, endpoints]) => `| ${module || "root"} | ${endpoints.length} |`,
  ),
  "",
  ...groups.flatMap(([module, endpoints]) => [
    `## ${module || "root"}`,
    "",
    "| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |",
    "|---|---|---|---|---|---|",
    ...endpoints.map(
      (entry) =>
        `| ${entry.method} | \`${entry.path}\` | ${entry.sideEffect} | ${entry.request} | ${entry.response} | \`${entry.sourceFile}\` |`,
    ),
    "",
  ]),
].join("\n");
await mkdir(path.join(root, "docs"), { recursive: true });
await writeFile(
  path.join(root, "docs", "api-catalog.md"),
  `${markdown.trimEnd()}\n`,
);
console.log(
  `Generated ${catalog.length} endpoint definitions from ${files.length} frontend chunks.`,
);
