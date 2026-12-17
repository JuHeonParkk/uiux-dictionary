import { BookOpen } from "lucide-react";
import Link from "next/link";
import { BottomSheetExample } from "@/components/brand/bottom-sheet-example";
import { SiteHeader } from "@/components/layout/site-header";
import { HomeSearch } from "@/features/search/home-search";
import { homeExamples } from "@/data/terms";

const links = [{ label: "전체 용어", href: "/terms", icon: BookOpen }];

export default function Home() {
  return (
    <>
      <SiteHeader links={links} />
      <main id="main" tabIndex={-1} className="flex flex-1 items-center bg-midnight py-6 text-paper">
        <div className="page-width @container flex items-center justify-between gap-6">
          <div className="grid w-full min-w-0 max-w-[616px] justify-items-start gap-6">
            <div className="grid gap-2">
              <p className="type-label-sm text-mint">개발자를 위한 UI/UX 사전</p>
              <h1 className="type-h1 grid gap-2 text-balance md:type-display">
                <span>매일 보는 UI,</span>
                <span className="text-mint">정확한 이름으로.</span>
              </h1>
            </div>
            <HomeSearch examples={homeExamples.map(({ phrase }) => phrase)} />
          </div>
          <Link
            href="/terms/bottom-sheet"
            aria-label="바텀 시트 상세 보기"
            className="hidden shrink-0 rounded-xl focus-visible:outline-focus-inverse @[62rem]:block"
          >
            <BottomSheetExample />
          </Link>
        </div>
      </main>
    </>
  );
}
