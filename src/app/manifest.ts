import type { MetadataRoute } from "next";

import { siteName, siteUrl } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  const base = siteUrl.replace(/\/$/, "");

  return {
    name: siteName,
    short_name: "CasinoX",
    start_url: "/",
    display: "standalone",
    background_color: "#05060a",
    theme_color: "#05060a",
    icons: [
      {
        src: `${base}/favicon.ico`,
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
