import { connection } from "next/server";
import { Suspense } from "react";
import { homeExamples, terms } from "@/data/terms";
import { TermListSkeleton } from "@/features/search/term-list-skeleton";
import { TermSearch } from "@/features/search/term-search";
import { pageMetadata } from "@/lib/site";
import { getSearchData } from "@/lib/search";

export const metadata = pageMetadata("/terms", "전체 용어", "이름과 일상 표현으로 UI/UX 용어를 찾고 분류별 동작 예시를 확인하세요.");

export default function TermsPage() {
  return (
    <div className="mx-auto grid w-full max-w-[824px] gap-6">
      <Suspense fallback={<TermListSkeleton />}>
        <InitialResults />
      </Suspense>
    </div>
  );
}

// 첫 요청에서는 URL에 맞는 목록을 HTML로 보내고, 이후 입력은 브라우저에서 처리한다.
async function InitialResults() {
  await connection();
  return <TermSearch data={getSearchData(terms)} example={homeExamples[0].phrase} />;
}
