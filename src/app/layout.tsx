import type { Metadata, Viewport } from "next";
import "./main.css";
import "./sections.css";
import LayoutWrapper from "./components/LayoutWrapper";
import JsonLd from "./components/JsonLd";
import { BUSINESS } from "@/content/business";
import { businessSchema } from "@/lib/schema";

const geistSans = { variable: "--font-geist-sans" };
const geistMono = { variable: "--font-geist-mono" };

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: "Moverscale — Google Local Services Ads & Websites for Movers",
  description: BUSINESS.description,
};

export const viewport: Viewport = {
  themeColor: "#111820",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#111820" />
        <meta name="msapplication-navbutton-color" content="#111820" />
        <meta name="apple-mobile-web-app-status-bar-style" content="#111820" />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <JsonLd data={businessSchema()} />
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}

