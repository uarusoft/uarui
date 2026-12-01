import { CliInstallTabs } from "@/components/docs/cli-install-tabs";
import { CopyButton } from "@/components/docs/copy-button";
import { DocsShell } from "@/components/docs/docs-shell";
import type { TocItem } from "@/components/docs/table-of-contents";
import { DICTIONARIES, type Locale } from "@/i18n/dictionaries";

const NAMESPACE_SNIPPET = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "registries": {
    "@uarui": "https://ui.uarusoft.com.br/r/{name}.json"
  }
}`;

const GLOBALS_SNIPPET = `@import "tailwindcss";
@import "./tokens.css";`;

export function DocsIntroView({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale].docs.intro;
  const copyDict = DICTIONARIES[locale].docs.component;

  const toc: TocItem[] = [
    { id: "registry", title: dict.registryTitle },
    { id: "install", title: dict.installTitle },
    { id: "theme", title: dict.themeTitle },
  ];

  return (
    <DocsShell locale={locale} toc={toc}>
      <div className="flex flex-col gap-10">
        <div>
          <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-muted-foreground">
            {dict.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-[clamp(32px,3.5vw,42px)] leading-[1.08] font-medium tracking-[-0.03em] text-foreground">
            {dict.title}
          </h1>
          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-muted-foreground">
            {dict.lead}
          </p>
        </div>

        <section id="registry" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="border-b border-border pb-2 text-[20px] font-medium tracking-[-0.015em] text-foreground">
            {dict.registryTitle}
          </h2>
          <p className="text-[15px] leading-[1.6] text-muted-foreground">
            {dict.registryBody}
          </p>
          <div className="overflow-hidden rounded-md border border-border bg-[#1a1b1f] text-[#eceef0]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[12px] text-[#9d9b94]">
              <span>components.json</span>
              <CopyButton
                value={NAMESPACE_SNIPPET}
                copyLabel={copyDict.copy}
                copiedLabel={copyDict.copied}
              />
            </div>
            <pre className="overflow-x-auto no-scrollbar p-4 font-mono text-[13px] leading-relaxed">
              <code>{NAMESPACE_SNIPPET}</code>
            </pre>
          </div>
        </section>

        <section id="install" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="border-b border-border pb-2 text-[20px] font-medium tracking-[-0.015em] text-foreground">
            {dict.installTitle}
          </h2>
          <p className="text-[15px] leading-[1.6] text-muted-foreground">
            {dict.installBody}
          </p>
          <CliInstallTabs item="button" locale={locale} />
        </section>

        <section id="theme" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="border-b border-border pb-2 text-[20px] font-medium tracking-[-0.015em] text-foreground">
            {dict.themeTitle}
          </h2>
          <CliInstallTabs item="theme" locale={locale} />
          <p className="pt-2 text-[15px] leading-[1.6] text-muted-foreground">
            {dict.themeBody}
          </p>
          <div className="overflow-hidden rounded-md border border-border bg-[#1a1b1f] text-[#eceef0]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[12px] text-[#9d9b94]">
              <span>src/app/globals.css</span>
              <CopyButton
                value={GLOBALS_SNIPPET}
                copyLabel={copyDict.copy}
                copiedLabel={copyDict.copied}
              />
            </div>
            <pre className="overflow-x-auto no-scrollbar p-4 font-mono text-[13px] leading-relaxed">
              <code>{GLOBALS_SNIPPET}</code>
            </pre>
          </div>
        </section>
      </div>
    </DocsShell>
  );
}
