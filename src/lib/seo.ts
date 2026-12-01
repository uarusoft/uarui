import type { Metadata } from "next";
import type { Locale } from "@/i18n/dictionaries";

export const SITE_URL = "https://ui.uarusoft.com.br";
export const SITE_NAME = "UarUI";

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  keywords = [],
  absoluteTitle = false,
}: {
  locale: Locale;
  /** Canonical path WITHOUT locale prefix, e.g. "/" or "/docs/components/data-table/" */
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}): Metadata {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const enPath = normalized;
  const ptPath = normalized === "/" ? "/pt/" : `/pt${normalized}`;
  const canonicalPath = locale === "pt" ? ptPath : enPath;

  const baseKeywords =
    locale === "pt"
      ? [
          "UarUI",
          "shadcn/ui",
          "registry shadcn",
          "@uarui",
          "Base UI",
          "componentes React",
          "Tailwind CSS v4",
          "Data Table",
          "tabela de dados",
          "Uarusoft",
        ]
      : [
          "UarUI",
          "shadcn/ui",
          "shadcn registry",
          "@uarui",
          "Base UI",
          "React components",
          "Tailwind CSS v4",
          "Data Table",
          "Uarusoft",
        ];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...baseKeywords, ...keywords],
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: enPath,
        "pt-BR": ptPath,
        "x-default": enPath,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: `${SITE_URL}${canonicalPath}`,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? ["en_US"] : ["pt_BR"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
