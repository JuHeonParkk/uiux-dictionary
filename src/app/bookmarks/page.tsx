import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { terms } from "@/data/terms";
import { BookmarkList } from "@/features/bookmarks/bookmark-list";
import { getSearchData } from "@/lib/search";

export const metadata = { title: "즐겨찾기", robots: { index: false } };

export default function BookmarksPage() {
  return (
    <>
      <SiteHeader section="bookmarks" />
      <main id="main" tabIndex={-1} className="page-width flex flex-1 flex-col gap-6 py-6">
        <BookmarkList items={getSearchData(terms).items} />
      </main>
      <SiteFooter />
    </>
  );
}
