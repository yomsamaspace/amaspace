import type { IncomingMessage, ServerResponse } from "node:http";
import { Buffer } from "node:buffer";

type PublicSanityConfig = { projectId: string; dataset: string; apiVersion: string };

const MAX_URI_BYTES = 16 * 1024;
const MAX_RESPONSE_BYTES = 4 * 1024 * 1024;
const REQUEST_TIMEOUT_MS = 10_000;
const PREFIX = "/api/cms";

export function publicSanityConfig(env: Record<string, string | undefined>): PublicSanityConfig {
  const config = {
    projectId: env.VITE_SANITY_PROJECT_ID?.trim() || "ple8hlx0",
    dataset: env.VITE_SANITY_DATASET?.trim() || "production",
    apiVersion: env.VITE_SANITY_API_VERSION?.trim() || "2024-01-01",
  };
  if (!/^[a-z0-9]{1,50}$/.test(config.projectId) || !/^[a-zA-Z0-9_-]{1,64}$/.test(config.dataset) || !/^\d{4}-\d{2}-\d{2}$/.test(config.apiVersion)) {
    throw new Error("Invalid public CMS configuration.");
  }
  return config;
}

function sendError(response: ServerResponse, status: number, message: string) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.end(JSON.stringify({ error: { type: "cmsQueryError", description: message } }));
}

async function readBoundedBody(response: Response): Promise<string> {
  if (Number(response.headers.get("content-length")) > MAX_RESPONSE_BYTES) throw new Error("CMS response too large.");
  const reader = response.body?.getReader();
  if (!reader) throw new Error("Empty CMS response.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_RESPONSE_BYTES) {
        await reader.cancel();
        throw new Error("CMS response too large.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  return Buffer.concat(chunks).toString("utf8");
}

/** Anonymous reads only. The upstream project, dataset and operation never come from the visitor. */
export function createSanityQueryHandler(config: PublicSanityConfig) {
  const allowedPath = `v${config.apiVersion}/data/query/${config.dataset}`;
  const upstreamEndpoint = `https://${config.projectId}.apicdn.sanity.io/${allowedPath}`;

  return async function sanityQueryHandler(request: IncomingMessage, response: ServerResponse): Promise<void> {
    if (request.method !== "GET") {
      response.setHeader("Allow", "GET");
      sendError(response, 405, "Only public GET queries are supported.");
      return;
    }

    const rawUrl = request.url || "";
    if (Buffer.byteLength(rawUrl) > MAX_URI_BYTES) {
      sendError(response, 414, "The query URL is too long.");
      return;
    }

    let url: URL;
    try {
      url = new URL(rawUrl, "http://cms.local");
    } catch {
      sendError(response, 400, "Invalid query URL.");
      return;
    }

    const rawPath = rawUrl.split("?", 1)[0];
    const rewritePaths = url.searchParams.getAll("path");
    const directPath = url.pathname.startsWith(`${PREFIX}/`) ? url.pathname.slice(PREFIX.length + 1) : undefined;
    const queryPath = directPath ?? (url.pathname === PREFIX ? rewritePaths[0] : undefined);
    if (rawPath !== url.pathname || queryPath !== allowedPath || rewritePaths.length > 1 || (rewritePaths.length === 1 && rewritePaths[0] !== allowedPath)) {
      sendError(response, 404, "This CMS endpoint is not available.");
      return;
    }
    url.searchParams.delete("path");

    const query = url.searchParams.get("query");
    const seen = new Set<string>();
    let valid = Boolean(query?.trim());
    for (const [name, value] of url.searchParams) {
      if (seen.has(name)) valid = false;
      seen.add(name);
      if (name === "query") continue;
      if (name === "returnQuery" && (value === "true" || value === "false")) continue;
      if (name === "perspective" && value === "published") continue;
      if (name === "tag" && /^[a-zA-Z0-9._-]{1,128}$/.test(value)) continue;
      if (/^\$[a-zA-Z_][a-zA-Z0-9_]*$/.test(name)) {
        try { JSON.parse(value); } catch { valid = false; }
        continue;
      }
      valid = false;
    }
    if (!valid || seen.size > 80) {
      sendError(response, 400, "A valid public query and query parameters are required.");
      return;
    }

    // Published, unauthenticated reads only; never forward browser headers or credentials.
    url.searchParams.set("perspective", "published");
    const upstreamUrl = `${upstreamEndpoint}?${url.searchParams.toString()}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const upstream = await fetch(upstreamUrl, {
        method: "GET",
        headers: { Accept: "application/json" },
        credentials: "omit",
        redirect: "error",
        signal: controller.signal,
      });
      if (!upstream.ok) {
        await upstream.body?.cancel();
        sendError(response, upstream.status === 400 ? 400 : 502, "The public catalogue could not be loaded. Please try again.");
        return;
      }
      const body = await readBoundedBody(upstream);
      const payload: unknown = JSON.parse(body);
      if (!payload || typeof payload !== "object" || !("result" in payload)) throw new Error("Invalid CMS response.");
      response.statusCode = 200;
      response.setHeader("Content-Type", "application/json; charset=utf-8");
      response.setHeader("Cache-Control", "public, max-age=60, s-maxage=60");
      response.setHeader("X-Content-Type-Options", "nosniff");
      response.end(body);
    } catch {
      sendError(response, controller.signal.aborted ? 504 : 502, "The public catalogue could not be loaded. Please try again.");
    } finally {
      clearTimeout(timer);
    }
  };
}
