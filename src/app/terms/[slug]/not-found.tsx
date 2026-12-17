import { Suspense } from "react";
import { SearchReturnLink } from "@/features/search/search-links";

export default function TermNotFound() {
  return (
    <div className="grid gap-4">
      <h1 className="type-h2">용어를 찾을 수 없어요</h1>
      <p>주소를 확인하거나 다른 용어를 검색해 보세요.</p>
      <Suspense>
        <SearchReturnLink />
      </Suspense>
    </div>
  );
}
