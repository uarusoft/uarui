"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  TableOfContents,
  type TocItem,
} from "@/components/docs/table-of-contents";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { DICTIONARIES, type Locale, withLocale } from "@/i18n/dictionaries";
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORY_ORDER,
} from "@/lib/registry-catalog";
import { cn } from "@/lib/utils";

export function DocsShell({
  locale,
  toc = [],
  children,
}: {
  locale: Locale;
  toc?: TocItem[];
  children: React.ReactNode;
}) {
  const dict = DICTIONARIES[locale].docs.sidebar;
  const pathname = usePathname();

  const isActive = (href: string) => {
    const a = pathname.replace(/\/$/, "") || "/";
    const b = href.replace(/\/$/, "") || "/";
    return a === b;
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader locale={locale} />

      <div className="mx-auto flex w-full max-w-[1360px] flex-1 items-start gap-10 px-5 py-10 sm:px-8 lg:py-12">
        <aside className="sticky top-[96px] hidden w-[210px] shrink-0 lg:block">
          <div className="no-scrollbar flex max-h-[calc(100vh-7rem)] flex-col gap-7 overflow-y-auto pr-2">
            <div>
              <p className="mb-2.5 font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-muted-foreground">
                {dict.gettingStarted}
              </p>
              <ul className="flex flex-col gap-1">
                {[
                  {
                    href: withLocale(locale, "/docs/"),
                    label: dict.introduction,
                  },
                  {
                    href: withLocale(locale, "/docs/theming/"),
                    label: dict.theming,
                  },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "block rounded-sm px-3 py-1.5 text-[14px] transition-colors",
                        isActive(item.href)
                          ? "bg-surface font-medium text-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-2.5 font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-muted-foreground">
                {dict.featured}
              </p>
              <ul className="flex flex-col gap-1">
                {COMPONENT_CATALOG.filter((item) => item.featured).map(
                  (item) => {
                    const href = withLocale(
                      locale,
                      `/docs/components/${item.slug}/`,
                    );
                    return (
                      <li key={item.slug}>
                        <Link
                          href={href}
                          className={cn(
                            "flex items-center justify-between rounded-sm px-3 py-1.5 text-[14px] transition-colors",
                            isActive(href)
                              ? "bg-primary/10 font-medium text-primary"
                              : "font-medium text-foreground hover:bg-accent",
                          )}
                        >
                          <span>{item.name}</span>
                          <span className="rounded-full bg-primary px-1.5 py-0.5 font-mono text-[9.5px] leading-none font-medium tracking-wider uppercase text-primary-foreground">
                            {dict.featuredBadge}
                          </span>
                        </Link>
                      </li>
                    );
                  },
                )}
              </ul>
            </div>

            {COMPONENT_CATEGORY_ORDER.map((category) => {
              const items = COMPONENT_CATALOG.filter(
                (item) => !item.featured && item.category === category,
              );
              if (items.length === 0) return null;

              return (
                <div key={category}>
                  <p className="mb-2.5 font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-muted-foreground">
                    {dict.groups[category]}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {items.map((item) => {
                      const href = withLocale(
                        locale,
                        `/docs/components/${item.slug}/`,
                      );
                      return (
                        <li key={item.slug}>
                          <Link
                            href={href}
                            className={cn(
                              "block rounded-sm px-3 py-1.5 text-[14px] transition-colors",
                              isActive(href)
                                ? "bg-surface font-medium text-foreground"
                                : "text-muted-foreground hover:bg-accent hover:text-foreground",
                            )}
                          >
                            {item.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </aside>

        <main className="min-w-0 flex-1 max-w-[780px]">{children}</main>

        <aside className="sticky top-[96px] hidden w-[196px] shrink-0 xl:block">
          <TableOfContents items={toc} title={dict.onThisPage} />
        </aside>
      </div>

      <SiteFooter locale={locale} />
    </div>
  );
}
