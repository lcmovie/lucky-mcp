export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiEndpoint {
  id: string;
  module: string;
  method: HttpMethod;
  path: string;
  sourceFile: string;
  firstSeen: string;
  lastVerified: string;
  request: "none-or-query" | "json" | "multipart";
  response: "json" | "binary";
  sideEffect: "read" | "write" | "delete";
  verification: string;
}

export interface LuckyClientOptions {
  baseUrl: string;
  openToken: string;
  timeoutMs?: number;
  tlsVerify?: boolean;
}

export interface LuckyRequest {
  method: HttpMethod;
  path: string;
  query?: Record<string, unknown>;
  body?: unknown;
  responseType?: "json" | "text" | "binary";
}
