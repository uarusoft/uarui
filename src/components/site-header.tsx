"use client";

import { Globe, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@registry/uarui/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@registry/uarui/ui/sheet";
import {
  DICTIONARIES,
  type Locale,
  withLocale,
} from "@/i18n/dictionaries";

function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const clean = pathname || "/";
  if (targetLocale === "pt") {
    if (clean.startsWith("/pt")) return clean;
    return clean === "/" ? "/pt/" : `/pt${clean}`;
  }
  if (clean === "/pt" || clean === "/pt/") return "/";
  if (clean.startsWith("/pt/")) return clean.slice(3);
  return clean;
}

function GithubIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function UaruiBrand({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-display text-[20px] leading-none font-medium tracking-[-0.02em] text-foreground ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-[20px] shrink-0 fill-primary"
      >
        <path d="M2.5 21.5V12a9.5 9.5 0 0 1 19 0v9.5h-6V12a3.5 3.5 0 0 0-7 0v9.5z" />
      </svg>
      <span>UarUI</span>
    </span>
  );
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const otherLocale: Locale = locale === "en" ? "pt" : "en";
  const switchedHref = switchLocalePath(pathname, otherLocale);

  const navLinks = [
    { href: withLocale(locale, "/docs/"), label: dict.nav.docs },
    {
      href: withLocale(locale, "/docs/components/data-table/"),
      label: dict.nav.dataTable,
    },
    {
      href: withLocale(locale, "/docs/components/button/"),
      label: dict.nav.components,
    },
    { href: withLocale(locale, "/docs/theming/"), label: dict.nav.theming },
  ];

  return (
    <header className="sticky top-0 z-50 h-[64px] border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8">
        <div className="flex items-center gap-8">
          <Link
            href={withLocale(locale, "/")}
            aria-label="UarUI"
            className="inline-flex items-center rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <UaruiBrand />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative inline-flex h-9 items-center px-3 text-[14.5px] font-medium text-foreground/85 transition-colors duration-[180ms] ease-uaru hover:text-foreground before:pointer-events-none before:content-[''] before:absolute before:inset-x-3 before:-bottom-[2px] before:h-[2px] before:rounded-[2px] before:bg-current before:origin-right before:scale-x-0 before:transition-transform before:duration-[180ms] before:ease-uaru hover:before:origin-left hover:before:scale-x-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button
            render={<Link href={switchedHref} title={dict.nav.switchTitle} />}
            nativeButton={false}
            variant="ghost"
            size="sm"
            className="gap-1.5 font-mono text-[12px]"
          >
            <Globe className="size-3.5" />
            <span>{dict.nav.switchLabel}</span>
          </Button>

          <Button
            render={
              <a
                href="https://github.com/uarusoft/uarui"
                target="_blank"
                rel="noreferrer"
              />
            }
            nativeButton={false}
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <GithubIcon className="size-3.5" />
            <span>{dict.nav.github}</span>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-sm"
                  className="md:hidden"
                  aria-label="Toggle menu"
                />
              }
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] p-0">
              <SheetHeader className="border-b border-border px-5 py-4">
                <SheetTitle>
                  <UaruiBrand />
                </SheetTitle>
                <SheetDescription className="sr-only">
                  UarUI navigation
                </SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-1 p-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-sm px-3 py-2.5 text-[15px] font-medium text-foreground hover:bg-accent"
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href="https://github.com/uarusoft/uarui"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-2 rounded-sm px-3 py-2.5 text-[15px] font-medium text-foreground hover:bg-accent"
                >
                  <GithubIcon className="size-4" />
                  <span>{dict.nav.github}</span>
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
