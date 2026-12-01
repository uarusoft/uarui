import Link from "next/link";
import { Badge } from "@registry/uarui/ui/badge";
import { Button, ButtonArrow } from "@registry/uarui/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@registry/uarui/ui/card";
import { Input } from "@registry/uarui/ui/input";
import { Label } from "@registry/uarui/ui/label";
import { DataTableHeroDemo } from "@/components/docs/data-table-demos";
import { HeroQuickstartTabs } from "@/components/docs/hero-quickstart-tabs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { DICTIONARIES, type Locale, withLocale } from "@/i18n/dictionaries";
import { COMPONENT_CATALOG } from "@/lib/registry-catalog";

export function HomeView({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale].home;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader locale={locale} />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-background py-20 lg:py-28">
          <div className="mx-auto flex max-w-[1360px] flex-col items-center px-5 text-center sm:px-8">
            <Badge variant="secondary">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-[13px] shrink-0 fill-primary"
              >
                <path d="M2.5 21.5V12a9.5 9.5 0 0 1 19 0v9.5h-6V12a3.5 3.5 0 0 0-7 0v9.5z" />
              </svg>
              <span>{dict.badgeLead}</span>
              <span className="text-muted-foreground max-sm:hidden">
                {dict.badgeSub}
              </span>
            </Badge>

            <h1 className="mt-6 max-w-[24ch] font-display text-[clamp(38px,4.4vw,64px)] leading-[1.05] font-medium tracking-[-0.035em] text-foreground text-balance">
              {dict.title}
            </h1>

            <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.55] text-muted-foreground text-pretty sm:text-[18px]">
              {dict.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                render={
                  <Link href={withLocale(locale, "/docs/components/button/")} />
                }
                nativeButton={false}
              >
                <span>{dict.primaryCta}</span>
                <ButtonArrow />
              </Button>
              <Button
                render={<Link href={withLocale(locale, "/docs/")} />}
                nativeButton={false}
                variant="link"
              >
                <span>{dict.secondaryCta}</span>
                <ButtonArrow />
              </Button>
            </div>

            {/* Quick setup: components.json + AI Agent Prompt */}
            <div className="mt-12 w-full max-w-2xl text-left">
              <HeroQuickstartTabs locale={locale} />
            </div>
          </div>
        </section>

        {/* Flagship Highlight: Data Table */}
        <section className="border-b border-border bg-card/55 py-20 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2">
                  <Badge>{dict.featuredEyebrow}</Badge>
                  <span className="font-mono text-[12px] text-muted-foreground">
                    @uarui/data-table
                  </span>
                </div>
                <h2 className="mt-3 font-display text-[clamp(28px,3.2vw,44px)] leading-[1.08] font-medium tracking-[-0.025em] text-foreground">
                  {dict.featuredTitle}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.6] text-muted-foreground">
                  {dict.featuredLead}
                </p>
              </div>

              <Button
                render={
                  <Link
                    href={withLocale(locale, "/docs/components/data-table/")}
                  />
                }
                nativeButton={false}
                className="w-fit shrink-0"
              >
                <span>{dict.featuredCta}</span>
                <ButtonArrow />
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {dict.featuredPills.map((pill) => (
                <Badge key={pill} variant="outline" className="bg-background">
                  {pill}
                </Badge>
              ))}
            </div>

            <div className="mt-8 rounded-lg border border-border bg-background p-4 shadow-sm sm:p-5">
              <DataTableHeroDemo locale={locale} compact />
            </div>
          </div>
        </section>

        {/* Live Showcase */}
        <section className="bg-sky/45 py-20 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-sky-muted">
                {dict.showcaseEyebrow}
              </p>
              <h2 className="mt-2 font-display text-[clamp(28px,3vw,42px)] leading-[1.1] font-medium tracking-[-0.025em] text-foreground">
                {dict.showcaseTitle}
              </h2>
              <p className="mt-3 text-[16px] leading-[1.55] text-muted-foreground">
                {dict.showcaseLead}
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>{dict.showcaseCards.buttonsTitle}</CardTitle>
                  <CardDescription>
                    {dict.showcaseCards.buttonsDesc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="gap-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge>v0.1.0</Badge>
                    <Badge variant="secondary">Tailwind v4</Badge>
                    <Badge variant="outline">Base UI</Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <Button size="sm">
                      <span>Primary</span>
                      <ButtonArrow />
                    </Button>
                    <Button size="sm" variant="secondary">
                      Secondary
                    </Button>
                    <Button size="sm" variant="outline">
                      Outline
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{dict.showcaseCards.formTitle}</CardTitle>
                  <CardDescription>
                    {dict.showcaseCards.formDesc}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-3 rounded-md border border-border bg-surface p-4">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="home-email">
                        {dict.showcaseCards.formLabel}
                      </Label>
                      <Input
                        id="home-email"
                        type="email"
                        placeholder={dict.showcaseCards.formPlaceholder}
                      />
                    </div>
                    <Button size="sm" className="w-fit">
                      <span>{dict.showcaseCards.formCta}</span>
                      <ButtonArrow />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{dict.showcaseCards.indexTitle}</CardTitle>
                  <CardDescription>
                    {dict.showcaseCards.indexDesc}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {COMPONENT_CATALOG.map((item) => (
                      <Link
                        key={item.slug}
                        href={withLocale(
                          locale,
                          `/docs/components/${item.slug}/`,
                        )}
                        className="rounded-sm border border-border bg-background px-2.5 py-1 text-[13px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Roadmap dark band */}
        <section className="bg-inverse py-20 text-inverse-foreground lg:py-24">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-inverse-muted">
                {dict.roadmapEyebrow}
              </p>
              <h2 className="mt-2 font-display text-[clamp(28px,3vw,42px)] leading-[1.1] font-medium tracking-[-0.025em] text-inverse-foreground">
                {dict.roadmapTitle}
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {dict.roadmapItems.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-3 border-t border-white/12 pt-6"
                >
                  <span className="font-mono text-[11px] tracking-[0.08em] text-[#8fbcff]">
                    {item.tag}
                  </span>
                  <h3 className="text-[18px] font-medium text-inverse-foreground">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.55] text-inverse-foreground/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
