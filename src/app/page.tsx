import { PageLink } from "@/components/layout/page-link";
import { pageMetadata, siteTitle } from "@/lib/site";
import { BottomSheetExample } from "@/components/brand/bottom-sheet-example";
import { SiteHeader } from "@/components/layout/site-header";
import { HomeSearch } from "@/features/search/home-search";
import { homeExamples, terms } from "@/data/terms";
import { getSearchData } from "@/lib/search";

export const metadata = { ...pageMetadata("/", siteTitle), title: { absolute: siteTitle } };

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 items-center bg-midnight py-6 text-paper">
        <div className="page-width @container flex items-center justify-between gap-6">
          <div className="grid w-full min-w-0 justify-items-start @[62rem]:max-w-[616px] gap-6">
            <div className="grid gap-2">
              <p className="type-label-sm text-mint">개발자를 위한 UI/UX 사전</p>
              <h1 className="type-h1 grid gap-2 text-balance md:type-display">
                <span>매일 보는 UI,</span>
                <span className="text-mint">정확한 이름으로.</span>
              </h1>
            </div>
            <HomeSearch data={getSearchData(terms)} examples={homeExamples.map(({ phrase }) => phrase)} />
          </div>
          <PageLink
            href="/terms/bottom-sheet"
            prefetch={false}
            aria-label="바텀 시트 상세 보기"
            className="hidden shrink-0 rounded-xl transition-transform motion-safe:hover:-translate-y-2 focus-visible:outline-focus-inverse @[62rem]:block"
          >
            <BottomSheetExample />
          </PageLink>
        </div>
      </main>
    </>
  );
}
