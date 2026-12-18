import {
  ChevronRight, Columns3, Layers, ListFilter, MessageSquare, PanelBottom, PanelLeft, Route, Scan,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { categories, type CategoryId } from "@/data/categories";
import { TermPreview } from "@/features/term-preview/term-preview";
import { termsHref, type SearchTerm } from "@/lib/search";
import { cn } from "@/lib/utils";

const icons = {
  layout: Columns3, navigation: Route, input: ListFilter,
  overlay: Layers, feedback: MessageSquare, ux: Scan,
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

export function ResultList({ items, query, category, mode }: ResultListProps) {
  const gallery = mode === "gallery";
  const compact = mode === "related";

  return (
    <ul className={cn("@container/list grid min-w-0", gallery ? "gap-6 md:grid-cols-2 lg:grid-cols-3" : compact ? "divide-y" : "gap-4")}>
      {items.map((term, index) => {
        const Icon = termIcon(term);
        return (
          <li
            key={term.slug}
            className={cn(
              "grid min-w-0 gap-2",
              compact ? "py-4" : "rounded-lg border p-4",
              gallery && "content-start [content-visibility:auto] [contain-intrinsic-block-size:auto_296px]",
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
                <div className="relative flex flex-wrap items-center gap-2">
                  <h3 className={cn("min-w-0 flex-1", gallery && "basis-40")}>
                    <Link
                      href={termsHref(query, category, term.slug)}
                      prefetch={false}
                      className={cn(
                        "inline-flex min-h-11 max-w-full flex-wrap items-center gap-x-2 rounded-sm after:absolute after:inset-0 hover:text-primary hover:underline",
                        gallery && "flex-col items-start",
                      )}
                    >
                      <span className="type-h3">{term.nameKo}</span>
                      <span className="type-term text-slate" lang="en">{term.nameEn}</span>
                    </Link>
                  </h3>
                  <Badge>{categories.find(({ id }) => id === term.category)?.name}</Badge>
                  <ChevronRight size={18} className="shrink-0 text-slate" aria-hidden="true" />
                </div>
                {!gallery && <p className="text-slate">{term.definition}</p>}
              </div>
            </div>
            {!compact && (
              <TermPreview
                slug={term.slug}
                defer={index >= 3}
                className={mode === "search" ? "@[42rem]/list:col-start-1 @[42rem]/list:row-start-1" : undefined}
              />
            )}
            {gallery && <p className="type-small">{term.definition}</p>}
          </li>
        );
      })}
    </ul>
  );
}
