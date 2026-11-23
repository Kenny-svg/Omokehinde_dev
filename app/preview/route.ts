import type { NextRequest } from "next/server";
import { allowedUrl, rewriteHtml, screenWidth } from "@/lib/preview";

export async function GET(request: NextRequest) {
  const target = allowedUrl(request.nextUrl.searchParams.get("url") ?? "");
  if (!target) return new Response("This preview only loads the selected projects.", { status: 403 });

  const width = screenWidth(request.nextUrl.searchParams.get("w"));
  const upstream = await fetch(target, {
    redirect: "follow",
    cache: "no-store",
    headers: {
      accept: "text/html,application/xhtml+xml",
      "user-agent": request.headers.get("user-agent") ?? "Mozilla/5.0",
    },
  });

  const finalUrl = allowedUrl(upstream.url);
  if (!finalUrl) return new Response("This preview only loads the selected projects.", { status: 403 });

  const html = await upstream.text();
  const body = rewriteHtml(html, finalUrl, width);

  return new Response(body, {
    status: upstream.status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}
