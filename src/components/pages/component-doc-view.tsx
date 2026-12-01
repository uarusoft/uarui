import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/component-preview";
import { DocsShell } from "@/components/docs/docs-shell";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import type { TocItem } from "@/components/docs/table-of-contents";
import { DICTIONARIES, type Locale, withLocale } from "@/i18n/dictionaries";
import { COMPONENT_CATALOG, getComponentMeta } from "@/lib/registry-catalog";
import { REGISTRY_FILES } from "@/lib/registry-source";

export function ComponentDocView({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const meta = getComponentMeta(slug);
  if (!meta) notFound();

  const dict = DICTIONARIES[locale].docs.component;
  const sourceFiles = REGISTRY_FILES[meta.slug];
  const currentIndex = COMPONENT_CATALOG.findIndex((c) => c.slug === meta.slug);
  const prevComponent =
    currentIndex > 0 ? COMPONENT_CATALOG[currentIndex - 1] : null;
  const nextComponent =
    currentIndex >= 0 && currentIndex < COMPONENT_CATALOG.length - 1
      ? COMPONENT_CATALOG[currentIndex + 1]
      : null;

  const toc: TocItem[] = [
    { id: "installation", title: dict.installation },
    { id: "usage", title: dict.usage },
    ...meta.examples.map((ex) => ({
      id: ex.id,
      title: ex.title[locale],
    })),
    ...(meta.baseUiDocsUrl
      ? [{ id: "api-reference", title: dict.apiReference }]
      : []),
  ];

  return (
    <DocsShell locale={locale} toc={toc}>
      <div className="flex flex-col gap-11">
        {/* Header row with title + compact Prev/Next icon buttons */}
        <div>
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-display text-[clamp(32px,3.5vw,42px)] leading-[1.08] font-medium tracking-[-0.03em] text-foreground">
              {meta.name}
            </h1>

            <div className="flex shrink-0 items-center gap-1.5 pt-1">
              {prevComponent ? (
                <Link
                  href={withLocale(
                    locale,
                    `/docs/components/${prevComponent.slug}/`,
                  )}
                  title={`${dict.previous}: ${prevComponent.name}`}
                  aria-label={`${dict.previous}: ${prevComponent.name}`}
                  className="inline-flex size-8 items-center justify-center rounded-sm border border-border bg-surface text-foreground transition-colors hover:border-border-strong hover:bg-card"
                >
                  <ArrowLeft className="size-3.5" />
                </Link>
              ) : (
                <span className="inline-flex size-8 items-center justify-center rounded-sm border border-border/60 bg-surface/40 text-muted-foreground/40">
                  <ArrowLeft className="size-3.5" />
                </span>
              )}
              {nextComponent ? (
                <Link
                  href={withLocale(
                    locale,
                    `/docs/components/${nextComponent.slug}/`,
                  )}
                  title={`${dict.next}: ${nextComponent.name}`}
                  aria-label={`${dict.next}: ${nextComponent.name}`}
                  className="inline-flex size-8 items-center justify-center rounded-sm border border-border bg-surface text-foreground transition-colors hover:border-border-strong hover:bg-card"
                >
                  <ArrowRight className="size-3.5" />
                </Link>
              ) : (
                <span className="inline-flex size-8 items-center justify-center rounded-sm border border-border/60 bg-surface/40 text-muted-foreground/40">
                  <ArrowRight className="size-3.5" />
                </span>
              )}
            </div>
          </div>

          <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.6] text-muted-foreground">
            {meta.description[locale]}
          </p>
        </div>

        {/* Hero Preview + collapsible demo code */}
        <ComponentPreview
          demoId={meta.heroDemoId}
          code={meta.heroCode}
          locale={locale}
        />

        {/* Installation: Command + Manual (deps + full source code) */}
        <section id="installation" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="border-b border-border pb-2 text-[22px] font-medium tracking-[-0.02em] text-foreground">
            {dict.installation}
          </h2>
          <InstallationTabs
            slug={meta.slug}
            dependencies={meta.dependencies}
            files={sourceFiles}
            locale={locale}
          />
        </section>

        {/* Usage: Imports + JSX */}
        <section id="usage" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="border-b border-border pb-2 text-[22px] font-medium tracking-[-0.02em] text-foreground">
            {dict.usage}
          </h2>
          <CodeBlock
            code={meta.usageImports}
            copyLabel={dict.copy}
            copiedLabel={dict.copied}
          />
          <CodeBlock
            code={meta.usageJsx}
            copyLabel={dict.copy}
            copiedLabel={dict.copied}
          />
        </section>

        {/* Individual Example Sections */}
        {meta.examples.map((example) => (
          <section
            key={example.id}
            id={example.id}
            className="scroll-mt-24 flex flex-col gap-3.5"
          >
            <h2 className="border-b border-border pb-2 text-[22px] font-medium tracking-[-0.02em] text-foreground">
              {example.title[locale]}
            </h2>
            <p className="text-[15px] leading-[1.6] text-muted-foreground">
              {example.description[locale]}
            </p>
            <ComponentPreview
              demoId={example.demoId}
              code={example.code}
              locale={locale}
            />
          </section>
        ))}

        {/* API Reference */}
        {meta.baseUiDocsUrl && (
          <section
            id="api-reference"
            className="scroll-mt-24 flex flex-col gap-3"
          >
            <h2 className="border-b border-border pb-2 text-[22px] font-medium tracking-[-0.02em] text-foreground">
              {dict.apiReference}
            </h2>
            <p className="text-[15px] leading-[1.6] text-muted-foreground">
              {dict.apiReferencePrefix}
              <a
                href={meta.baseUiDocsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-current"
              >
                <span>{dict.apiReferenceLink}</span>
                <ExternalLink className="size-3.5" />
              </a>
              {dict.apiReferenceSuffix}
            </p>
          </section>
        )}

        {/* Bottom Pagination */}
        {(prevComponent || nextComponent) && (
          <nav
            aria-label="Pagination"
            className="flex items-center justify-between gap-4 border-t border-border pt-6"
          >
            {prevComponent ? (
              <Link
                href={withLocale(
                  locale,
                  `/docs/components/${prevComponent.slug}/`,
                )}
                className="group inline-flex items-center gap-2 rounded-sm border border-border bg-card px-3.5 py-2 text-[14px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface"
              >
                <ArrowLeft className="size-4 text-muted-foreground transition-transform group-hover:-translate-x-0.5" />
                <span>{prevComponent.name}</span>
              </Link>
            ) : (
              <span />
            )}

            {nextComponent && (
              <Link
                href={withLocale(
                  locale,
                  `/docs/components/${nextComponent.slug}/`,
                )}
                className="group inline-flex items-center gap-2 rounded-sm border border-border bg-card px-3.5 py-2 text-[14px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface"
              >
                <span>{nextComponent.name}</span>
                <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </nav>
        )}
      </div>
    </DocsShell>
  );
}
