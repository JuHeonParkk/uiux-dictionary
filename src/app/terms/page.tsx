import { Suspense } from "react";
import { homeExamples, terms } from "@/data/terms";
import { TermSearch } from "@/features/search/term-search";
import { getSearchData } from "@/lib/search";

export const metadata = { title: "전체 용어" };

export default function TermsPage() {
  return (
    <Suspense fallback={<p role="status">용어를 불러오는 중…</p>}>
      <TermSearch data={getSearchData(terms)} example={homeExamples[0].phrase} />
    </Suspense>
  );
}
