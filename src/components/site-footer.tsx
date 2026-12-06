import Link from "next/link";
import { DICTIONARIES, type Locale, withLocale } from "@/i18n/dictionaries";

export function SiteFooter({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];

  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-5 py-8 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <a
            href="https://uarusoft.com.br"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-display text-[15px] leading-none font-medium tracking-[-0.02em] text-foreground transition-opacity hover:opacity-80"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-[15px] shrink-0 fill-primary"
            >
              <path d="M2.5 21.5V12a9.5 9.5 0 0 1 19 0v9.5h-6V12a3.5 3.5 0 0 0-7 0v9.5z" />
            </svg>
            <span>Uarusoft</span>
          </a>
          <span aria-hidden="true">&middot;</span>
          <span>{dict.footer.slogan}</span>
          <span aria-hidden="true" className="hidden sm:inline">
            &middot;
          </span>
          <span className="hidden sm:inline">{dict.footer.openSource}</span>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={withLocale(locale, "/docs/")}
            className="transition-colors hover:text-foreground"
          >
            {dict.footer.docs}
          </Link>
          <Link
            href={withLocale(locale, "/docs/components/button/")}
            className="transition-colors hover:text-foreground"
          >
            {dict.footer.components}
          </Link>
          <a
            href="/DESIGN.md"
            className="transition-colors hover:text-foreground"
          >
            DESIGN.md
          </a>
          <a
            href="/llms.txt"
            className="transition-colors hover:text-foreground"
          >
            LLMs
          </a>
          <a
            href="https://github.com/uarusoft/uarui"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            {dict.footer.github}
          </a>
        </div>
      </div>
    </footer>
  );
}
