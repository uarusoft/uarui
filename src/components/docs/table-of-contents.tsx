"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface TocItem {
  id: string;
  title: string;
  depth?: 2 | 3;
}

export function TableOfContents({
  items,
  title,
}: {
  items: TocItem[];
  title: string;
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const ids = items.map((item) => item.id);

    const updateActiveFromScroll = () => {
      const scrollY = window.scrollY;
      const offset = 120;

      // If near the very bottom of the page, activate the last section
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveId(ids[ids.length - 1]);
        return;
      }

      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActiveFromScroll();

    window.addEventListener("scroll", updateActiveFromScroll, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveFromScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateActiveFromScroll);
      window.removeEventListener("resize", updateActiveFromScroll);
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav aria-label={title} className="flex flex-col gap-2.5">
      <p className="text-[12px] font-medium text-foreground">{title}</p>
      <ul className="flex flex-col border-l border-border">
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  const target = document.getElementById(item.id);
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                    setActiveId(item.id);
                    window.history.replaceState(null, "", `#${item.id}`);
                  }
                }}
                className={cn(
                  "-ml-px block border-l-2 py-1 text-[13px] leading-[1.45] transition-colors",
                  item.depth === 3 ? "pl-6" : "pl-3.5",
                  active
                    ? "border-foreground font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:border-border-strong hover:text-foreground",
                )}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
