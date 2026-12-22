import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ComparisonSkeleton } from "@/features/compare/comparison-skeleton";
import { Comparison } from "@/features/compare/comparison";
import { pageMetadata } from "@/lib/site";
import { terms } from "@/data/terms";
import { comparisonViews } from "@/features/compare/comparison-view";

export const metadata = pageMetadata(
  "/compare", "용어 비교", "모달과 다이얼로그, 토스트와 스낵바처럼 헷갈리는 UI/UX 용어를 동작 예시와 AI 요청문으로 비교하세요.",
);

export default function ComparePage() {
  return (
    <>
      <SiteHeader section="compare" />
      <main id="main" tabIndex={-1} className="page-width flex flex-1 flex-col gap-6 py-6">
        <h1 className="type-h2 md:type-h1">용어 비교</h1>
        <Suspense fallback={<ComparisonSkeleton />}>
          <Comparison topics={comparisonViews()} items={terms.map(({ slug, nameKo, nameEn, definition, useCase }) =>
            ({ slug, nameKo, nameEn, definition, useCase }))} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
