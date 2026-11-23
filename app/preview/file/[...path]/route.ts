import type { NextRequest } from "next/server";
import { previewHosts, rewriteCss, rewriteScript } from "@/lib/preview";

type FileContext = { params: Promise<{ path: string[] }> };

async function proxy(request: NextRequest, context: FileContext) {
  const { path } = await context.params;
  const [host, ...rest] = path ?? [];
  if (!host || !previewHosts.has(host) || rest.some((segment) => segment === ".." || segment === ".")) {
    return new Response("This preview only loads the selected projects.", { status: 403 });
  }

  const pathname = `/${rest.map((segment) => encodeURIComponent(segment)).join("/")}`;
  const target = new URL(`${pathname}${request.nextUrl.search}`, `https://${host}`);
  const headers = new Headers();
  const accept = request.headers.get("accept");
  const contentType = request.headers.get("content-type");
  if (accept) headers.set("accept", accept);
  if (contentType) headers.set("content-type", contentType);
  headers.set("user-agent", request.headers.get("user-agent") ?? "Mozilla/5.0");

  const upstream = await fetch(target, {
    method: request.method,
    redirect: "follow",
    cache: "no-store",
    headers,
    body: request.method === "GET" || request.method === "HEAD" ? undefined : await request.arrayBuffer(),
  });

  const type = upstream.headers.get("content-type") ?? "application/octet-stream";
  const responseHeaders = {
    "content-type": type,
    "cache-control": "public, max-age=300",
  };

  if (type.includes("text/css")) {
    const css = rewriteCss(await upstream.text(), host);
    return new Response(css, { status: upstream.status, headers: responseHeaders });
  }

  if (type.includes("javascript")) {
    const source = rewriteScript(await upstream.text(), host);
    return new Response(source, { status: upstream.status, headers: responseHeaders });
  }

  return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
}

export function GET(request: NextRequest, context: FileContext) {
  return proxy(request, context);
}

export function POST(request: NextRequest, context: FileContext) {
  return proxy(request, context);
}
