import vinextHandler from "vinext/server/fetch-handler";
import { resolveRedirect } from "./redirects";

const BASE_SECURITY_HEADERS: ReadonlyArray<readonly [string, string]> = [
  ["Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload"],
  ["Cross-Origin-Opener-Policy", "same-origin"],
  ["X-Frame-Options", "DENY"],
  ["X-Content-Type-Options", "nosniff"],
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  ["Permissions-Policy", "camera=(), microphone=(), geolocation=()"],
];

function applyBaseSecurityHeaders(headers: Headers): void {
  for (const [key, value] of BASE_SECURITY_HEADERS) {
    headers.set(key, value);
  }
}

const worker: ExportedHandler<Env> = {
  async fetch(request, env, ctx): Promise<Response> {
    const url = new URL(request.url);

    // Permanent redirects for removed documentation URLs (see
    // ./redirects.ts). Checked before serving assets so old links and
    // search results land on the page that replaced them.
    const redirectTarget = resolveRedirect(url.pathname);
    if (redirectTarget) {
      const headers = new Headers({
        Location: `${redirectTarget}${url.search}`,
      });
      applyBaseSecurityHeaders(headers);
      return new Response(null, { status: 301, headers });
    }

    if (
      request.headers.has("x-vinext-prerender-secret") ||
      url.pathname.startsWith("/__vinext/") ||
      url.pathname.startsWith("/_vinext/static-cache/")
    ) {
      return vinextHandler.fetch(request, env, ctx);
    }

    let assetHit: Response | undefined;
    if ((request.method === "GET" || request.method === "HEAD") && env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) {
        assetHit = assetResponse;
      }
    }

    const response: Response =
      assetHit ?? (await vinextHandler.fetch(request, env, ctx));

    const headers = new Headers(response.headers);
    applyBaseSecurityHeaders(headers);

    // Allow shadcn CLI, AI agents, and third-party tooling to fetch static registry JSON, llms.txt, and DESIGN.md files.
    if (
      (url.pathname.startsWith("/r/") && url.pathname.endsWith(".json")) ||
      url.pathname === "/llms.txt" ||
      url.pathname === "/llms-full.txt" ||
      url.pathname === "/DESIGN.md"
    ) {
      headers.set("Access-Control-Allow-Origin", "*");
      headers.set("Cache-Control", "public, max-age=300");
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};

export default worker;
