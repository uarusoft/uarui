import type { Metadata, Viewport } from "next";
import { Albert_Sans, DM_Mono } from "next/font/google";
import { HtmlLangSync } from "@/components/lang-sync";
import { serializeJsonLd, SITE_NAME, SITE_URL } from "@/lib/seo";
import { Toaster } from "@registry/uarui/ui/sonner";
import "./globals.css";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-albert",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#fafaf8",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UarUI — Thoughtfully Designed React Components by Uarusoft",
    template: "%s | UarUI",
  },
  description:
    "Thoughtfully crafted, accessible React + Tailwind CSS v4 + Base UI components ready to install via the shadcn CLI.",
  applicationName: SITE_NAME,
  authors: [{ name: "Uarusoft", url: "https://uarusoft.com.br" }],
  creator: "Uarusoft",
  publisher: "Uarusoft",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "UarUI",
  alternateName: "@uarui",
  description:
    "Open-source React + Tailwind CSS v4 + Base UI component library and official shadcn/ui registry featuring a flagship operational Data Table.",
  url: SITE_URL,
  codeRepository: "https://github.com/uarusoft/uarui",
  programmingLanguage: ["TypeScript", "TSX", "CSS"],
  runtimePlatform: "React 19",
  license: "https://opensource.org/licenses/MIT",
  author: {
    "@type": "Organization",
    name: "Uarusoft",
    url: "https://uarusoft.com.br",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${albertSans.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLMs.txt — UarUI Registry Index for AI Agents"
        />
        <link
          rel="alternate"
          type="text/markdown"
          href="/DESIGN.md"
          title="DESIGN.md — UarUI Design System Specification"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(WEBSITE_JSON_LD),
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <HtmlLangSync />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
