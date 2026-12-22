import { ArrowLeftRight, Bookmark, BookOpen, type LucideIcon } from "lucide-react";
import { PageLink } from "@/components/layout/page-link";

type NavigationItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  current?: boolean;
};

type HeaderProps = {
  links?: readonly NavigationItem[];
  section?: "terms" | "compare" | "bookmarks";
};

export function SiteHeader({ section, links = [
  { label: "전체 용어", href: "/terms", icon: BookOpen, current: section === "terms" },
  { label: "즐겨찾기", href: "/bookmarks", icon: Bookmark, current: section === "bookmarks" },
  { label: "용어 비교", href: "/compare", icon: ArrowLeftRight, current: section === "compare" },
] }: HeaderProps) {
  return (
    <header className="bg-background shadow-[inset_0_-1px_var(--color-cloud)]">
      <a
        href="#main"
        className="sr-only bg-primary text-primary-foreground focus:not-sr-only focus:absolute focus:z-10 focus:rounded-md focus:p-4"
      >
        본문으로 건너뛰기
      </a>
      <div className="page-width flex min-h-16 flex-wrap items-center justify-between gap-2 md:min-h-20">
        <PageLink
          href="/"
          translate="no"
          className="type-wordmark inline-flex min-h-11 items-center gap-2 rounded-md transition-colors hover:text-primary"
        >
          <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
            <BookOpen aria-hidden="true" size={24} />
          </span>
          UIlingo
        </PageLink>
        {links.length > 0 && (
          <nav aria-label="주요 메뉴" className="flex flex-wrap gap-2 min-[360px]:gap-4 md:gap-6">
            {links.map(({ href, label, icon: Icon, current }) => (
              <PageLink
                key={href}
                href={href}
                aria-current={current ? "page" : undefined}
                className="type-label-sm inline-flex min-h-11 items-center gap-2 rounded-sm transition-colors hover:text-primary aria-[current=page]:text-primary md:type-label"
              >
                <Icon aria-hidden="true" size={18} className={href === "/bookmarks" ? "sm:hidden lg:block" : "hidden lg:block"} />
                <span className={href === "/bookmarks" ? "max-sm:sr-only" : undefined}>{label}</span>
              </PageLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
