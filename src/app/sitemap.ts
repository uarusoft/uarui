import type { MetadataRoute } from "next";
import { COMPONENT_CATALOG } from "@/lib/registry-catalog";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/docs/", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/docs/theming/", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  const componentPaths = COMPONENT_CATALOG.map((item) => ({
    path: `/docs/components/${item.slug}/`,
    priority: item.featured ? 0.95 : 0.8,
    changeFrequency: "weekly" as const,
  }));

  const allPaths = [...staticPaths, ...componentPaths];

  return allPaths.flatMap(({ path, priority, changeFrequency }) => {
    const enUrl = `${SITE_URL}${path}`;
    const ptUrl = `${SITE_URL}${path === "/" ? "/pt/" : `/pt${path}`}`;
    const alternates = {
      languages: {
        en: enUrl,
        "pt-BR": ptUrl,
      },
    };

    return [
      {
        url: enUrl,
        lastModified: now,
        changeFrequency,
        priority,
        alternates,
      },
      {
        url: ptUrl,
        lastModified: now,
        changeFrequency,
        priority: Math.max(0.5, Number((priority - 0.05).toFixed(2))),
        alternates,
      },
    ];
  });
}
