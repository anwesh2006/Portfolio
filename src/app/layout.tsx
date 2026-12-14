import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const sans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});
const mono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

const { name, description, siteUrl } = portfolioData;
const siteRoot = new URL((process.env.PORTFOLIO_SITE_URL ?? siteUrl).replace(/\/?$/, "/"));
const preview = new URL("portfolio-preview.png", siteRoot);
const title = `${name} | Developer Portfolio`;

export const metadata: Metadata = {
  metadataBase: siteRoot,
  title,
  description,
  authors: [{ name }],
  alternates: { canonical: siteRoot },
  openGraph: {
    title,
    description,
    type: "website",
    url: siteRoot,
    siteName: title,
    images: [{ url: preview, width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: new URL("favicon.png", siteRoot) },
};

const themeScript = `try {
  if (localStorage.getItem("portfolio-theme") === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch {}`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className={`${sans.variable} ${mono.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
