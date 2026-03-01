import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";
import { games } from "@/lib/games";
import { promotions } from "@/lib/promotions";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl.replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/casino",
    "/live",
    "/promotions",
    "/games",
    "/deposit",
    "/login",
    "/register",
    "/account",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
  }));

  const gameRoutes = games.map((g) => ({
    url: `${base}/games/${g.slug}`,
    lastModified: new Date(),
  }));

  const promoRoutes = promotions.map((p) => ({
    url: `${base}/promotions/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...gameRoutes, ...promoRoutes];
}
