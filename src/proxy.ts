import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

type Bucket = {
  count: number;
  resetAt: number;
};

const buckets = new Map<string, Bucket>();

function getKey(req: NextRequest) {
  const forwardedFor = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");
  const ip = (forwardedFor?.split(",")[0]?.trim() || realIp || "unknown").slice(0, 64);
  const path = req.nextUrl.pathname;
  return `${ip}:${path}`;
}

export function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;

  const isProtectedApi =
    path.startsWith("/api/auth") ||
    path === "/api/register" ||
    path.startsWith("/api/admin");

  if (!isProtectedApi) return NextResponse.next();

  const key = getKey(req);
  const now = Date.now();

  const windowMs = 10_000;
  const limit = 25;

  const b = buckets.get(key);
  if (!b || now > b.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return NextResponse.next();
  }

  b.count += 1;

  if (b.count > limit) {
    return new NextResponse(JSON.stringify({ error: "Too Many Requests" }), {
      status: 429,
      headers: {
        "Content-Type": "application/json",
        "Retry-After": Math.ceil((b.resetAt - now) / 1000).toString(),
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};
