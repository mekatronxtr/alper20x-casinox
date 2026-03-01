import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Providers } from "@/components/Providers";
import { siteName, siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s • ${siteName}`,
  },
  applicationName: siteName,
  description: "Alper20x CasinoX - neon dark casino UI concept",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: siteName,
    description: "Alper20x CasinoX - neon dark casino UI concept",
    siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: "Alper20x CasinoX - neon dark casino UI concept",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
