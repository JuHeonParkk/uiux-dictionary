import { BookOpen } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SearchReturnLink } from "@/features/search/search-links";

export default function NotFound() {
  return (
    <>
      <SiteHeader links={[{ href: "/terms", label: "전체 용어", icon: BookOpen }]} />
      <main id="main" tabIndex={-1} className="page-width flex flex-1 flex-col justify-center gap-4 py-6">
        <div className="grid gap-2">
          <p className="type-label text-primary">404</p>
          <h1 className="type-h2">페이지를 찾을 수 없어요</h1>
          <p>주소를 확인하거나 다른 용어를 검색해 보세요.</p>
        </div>
        <Suspense fallback={<Link href="/terms">전체 용어 보기</Link>}>
          <SearchReturnLink />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
