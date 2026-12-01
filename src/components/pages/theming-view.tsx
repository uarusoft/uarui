import { CliInstallTabs } from "@/components/docs/cli-install-tabs";
import { DocsShell } from "@/components/docs/docs-shell";
import type { TocItem } from "@/components/docs/table-of-contents";
import { DICTIONARIES, type Locale } from "@/i18n/dictionaries";

const SWATCHES = [
  { name: "Paper (Background)", token: "--p-bg", hex: "#fafaf8", dark: false },
  { name: "Surface", token: "--p-surface", hex: "#f1f0ec", dark: false },
  { name: "Card Paper", token: "--p-paper", hex: "#ffffff", dark: false },
  { name: "Ink (Foreground)", token: "--p-ink", hex: "#26251e", dark: true },
  { name: "Muted Ink", token: "--p-muted", hex: "#5a5850", dark: true },
  { name: "Cobalt (Primary)", token: "--p-accent", hex: "#2456d6", dark: true },
  { name: "Sky Ground", token: "--ground-bg", hex: "#c6d3df", dark: false },
  { name: "Sky Ink", token: "--ground-ink", hex: "#25303a", dark: true },
  { name: "Inverse Surface", token: "--p-inv-surface", hex: "#313029", dark: true },
] as const;

export function ThemingView({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale].docs.theming;
  const installTitle = DICTIONARIES[locale].docs.component.installation;

  const toc: TocItem[] = [
    { id: "installation", title: installTitle },
    { id: "palette", title: dict.paletteTitle },
    { id: "typography", title: dict.typographyTitle },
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

        <section id="installation" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="border-b border-border pb-2 text-[20px] font-medium tracking-[-0.015em] text-foreground">
            {installTitle}
          </h2>
          <CliInstallTabs item="theme" locale={locale} />
        </section>

        <section id="palette" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="border-b border-border pb-2 text-[20px] font-medium tracking-[-0.015em] text-foreground">
            {dict.paletteTitle}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="overflow-hidden rounded-md border border-border bg-card"
              >
                <div
                  className="flex h-20 items-end justify-between p-3 font-mono text-[12px]"
                  style={{
                    backgroundColor: swatch.hex,
                    color: swatch.dark ? "#dfdedb" : "#26251e",
                  }}
                >
                  <span>{swatch.hex}</span>
                </div>
                <div className="p-3">
                  <div className="text-[13.5px] font-medium text-foreground">
                    {swatch.name}
                  </div>
                  <div className="font-mono text-[11.5px] text-muted-foreground">
                    {swatch.token}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="typography" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="border-b border-border pb-2 text-[20px] font-medium tracking-[-0.015em] text-foreground">
            {dict.typographyTitle}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border border-border bg-card p-5">
              <span className="font-mono text-[11px] uppercase text-muted-foreground">
                Display &amp; Sans
              </span>
              <p className="mt-2 font-display text-[28px] font-medium tracking-[-0.025em] text-foreground">
                Albert Sans
              </p>
              <p className="mt-1 text-[13.5px] text-muted-foreground">
                {dict.sansDesc}
              </p>
            </div>
            <div className="rounded-md border border-border bg-card p-5">
              <span className="font-mono text-[11px] uppercase text-muted-foreground">
                Monospace
              </span>
              <p className="mt-2 font-mono text-[24px] font-medium text-foreground">
                DM Mono
              </p>
              <p className="mt-1 text-[13.5px] text-muted-foreground">
                {dict.monoDesc}
              </p>
            </div>
          </div>
        </section>
      </div>
    </DocsShell>
  );
}
