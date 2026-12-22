import {
  ChevronRight, Columns3, Layers, Palette, ListFilter, MessageSquare, PanelBottom, PanelLeft, Route, Scan,
} from "lucide-react";
import { memo, useEffect, useId, useRef, useState } from "react";
import { PageLink } from "@/components/layout/page-link";
import { Button } from "@/components/ui/button";
import { badgeVariants } from "@/components/ui/badge";
import { categories, type CategoryId } from "@/data/categories";
import { TermPreview } from "@/features/term-preview/term-preview";
import { matchRange, termsHref, type SearchTerm } from "@/lib/search";
import { cn } from "@/lib/utils";
import { rememberSearch } from "./recent-searches";

function Highlight({ text, query }: { text: string; query: string }) {
  const range = matchRange(text, query);
  if (!range) return text;
  return (
    <>{text.slice(0, range.start)}<mark className="bg-notice-surface text-ink">{text.slice(range.start, range.end)}</mark>{text.slice(range.end)}</>
  );
}

const icons = {
  layout: Columns3, navigation: Route, input: ListFilter,
  overlay: Layers, feedback: MessageSquare, ux: Scan, design: Palette,
};

function termIcon({ slug, category }: SearchTerm) {
  if (slug === "bottom-sheet") return PanelBottom;
  if (slug === "drawer") return PanelLeft;
  return icons[category];
}

type ResultListProps = {
  items: SearchTerm[];
  query: string;
  category: CategoryId | "";
  mode: "gallery" | "search" | "related";
};

const initialCount = 2;

export const ResultList = memo(function ResultList({ items, query, category, mode }: ResultListProps) {
  const listId = useId();
  const gallery = mode === "gallery";
  const compact = mode === "related";
  const [limit, setLimit] = useState(initialCount);
  const more = useRef<HTMLLIElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const focusNext = useRef<number | null>(null);
  const visible = items.slice(0, limit);

  useEffect(() => {
    if (focusNext.current !== null) {
      list.current?.children[focusNext.current]?.querySelector<HTMLAnchorElement>("a")?.focus();
      focusNext.current = null;
    }
    const target = more.current;
    if (!target || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || target.contains(document.activeElement)) return;
      observer.disconnect();
      setLimit(limit + 6);
    }, { rootMargin: "480px 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [limit, items]);

  function showAll() {
    focusNext.current = limit;
    setLimit(items.length);
  }

  return (
    <ul ref={list} className={cn("@container/list grid min-w-0", gallery ? "gap-6 md:grid-cols-2" : compact ? "divide-y" : "gap-4")}>
      {visible.map((term, index) => {
        const Icon = termIcon(term);
        const key = mode === "search" ? query : "";
        const reason = key && !matchRange(term.nameKo, key) && !matchRange(term.nameEn, key)
          ? [...term.aliases, ...term.searchPhrases].find((phrase) => matchRange(phrase, key) || matchRange(key, phrase))
          : undefined;
        return (
          <li key={term.slug} className={cn("grid min-w-0", gallery && "gap-2 md:row-span-3 md:grid-rows-subgrid")}>
            <PageLink
              href={termsHref(query, category, term.slug)}
              prefetch={false}
              onClick={() => rememberSearch(query)}
              aria-labelledby={`${listId}-${term.slug}`}
              className={cn(
                "group grid min-w-0 gap-2 rounded-lg transition-colors",
                compact ? "py-4" : "border p-4 hover:border-primary focus-visible:border-primary",
                gallery && "content-start md:row-span-3 md:grid-rows-subgrid",
                mode === "search" && "@[42rem]/list:grid-cols-[296px_minmax(0,1fr)] @[42rem]/list:items-center @[42rem]/list:gap-x-6 @[42rem]/list:px-6",
              )}
            >
              <div className={cn("flex min-w-0 items-center gap-4", mode === "search" && "@[42rem]/list:col-start-2")}>
                {!gallery && (
                  <span className="hidden size-12 shrink-0 place-items-center rounded-lg bg-selected text-primary @[42rem]/list:grid">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                )}
                <div className="grid min-w-0 flex-1 gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      id={`${listId}-${term.slug}`}
                      className={cn(
                        "flex min-h-11 min-w-0 flex-1 flex-wrap items-center gap-x-2 group-hover:text-primary group-focus-visible:text-primary",
                        gallery && "basis-40 flex-col items-start",
                      )}
                    >
                      <span className="type-h3"><Highlight text={term.nameKo} query={key} /></span>
                      <span className="type-term text-slate" lang="en"><Highlight text={term.nameEn} query={key} /></span>
                    </h3>
                    <span className={badgeVariants({ variant: "secondary" })}>{categories.find(({ id }) => id === term.category)?.name}</span>
                    <ChevronRight size={18} className="shrink-0 text-slate" aria-hidden="true" />
                  </div>
                  {!gallery && <p className="text-slate">{term.definition}</p>}
                  {reason && (
                    <p className="type-small text-slate">일치한 표현 · <Highlight text={reason} query={matchRange(reason, key) ? key : reason} /></p>
                  )}
                </div>
              </div>
              {!compact && (
                <TermPreview
                  slug={term.slug}
                  category={term.category}
                  defer={index >= initialCount}
                  className={mode === "search" ? "@[42rem]/list:col-start-1 @[42rem]/list:row-start-1" : undefined}
                />
              )}
              {gallery && <p className="type-small text-pretty">{term.definition}</p>}
            </PageLink>
          </li>
        );
      })}
      {limit < items.length && (
        <li ref={more} className="col-span-full grid">
          <Button variant="outline" onClick={showAll}>나머지 {items.length - limit}개 모두 보기</Button>
        </li>
      )}
    </ul>
  );
});
