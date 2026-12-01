import type { Metadata } from "next";
import { ComponentDocView } from "@/components/pages/component-doc-view";
import { COMPONENT_CATALOG, getComponentMeta } from "@/lib/registry-catalog";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return COMPONENT_CATALOG.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = getComponentMeta(slug);
  if (!meta) return { title: "Componente" };
  return buildPageMetadata({
    locale: "pt",
    path: `/docs/components/${meta.slug}/`,
    title: meta.name,
    description: meta.description.pt,
    keywords: [meta.name, `@uarui/${meta.slug}`],
  });
}

export default async function PtComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ComponentDocView slug={slug} locale="pt" />;
}
