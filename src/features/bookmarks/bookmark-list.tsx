"use client";

import { PageLink } from "@/components/layout/page-link";
import { Button } from "@/components/ui/button";
import { ResultList } from "@/features/search/result-list";
import type { SearchTerm } from "@/lib/search";
import { saveBookmarks, useBookmarks } from "./bookmarks";

export function BookmarkList({ items }: { items: SearchTerm[] }) {
  const { slugs, persistent } = useBookmarks();
  const bySlug = new Map<string, SearchTerm>(items.map((term) => [term.slug, term]));
  const saved = slugs.flatMap((slug) => bySlug.get(slug) ?? []);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="type-h2 md:type-h1">즐겨찾기 <span className="text-primary">{saved.length}개</span></h1>
        {!!saved.length && (
          <Button variant="ghost" size="sm" onClick={() => {
            if (window.confirm("이 브라우저의 즐겨찾기를 모두 삭제할까요?")) saveBookmarks([]);
          }}>전체 삭제</Button>
        )}
      </div>
      <p role="status" className="type-small text-slate">
        {persistent ? "이 브라우저에 저장한 용어를 최근 추가한 순서로 보여 드려요." : "저장소를 사용할 수 없어 이 화면을 새로고침하면 변경 내용이 사라져요."}
      </p>
      {saved.length ? (
        <ResultList items={saved} query="" category="" mode="gallery" />
      ) : (
        <div className="grid justify-items-start gap-2 rounded-xl bg-mist p-6">
          <h2 className="type-h3">저장한 용어가 없어요</h2>
          <p>다시 보고 싶은 용어의 책갈피를 눌러 보세요.</p>
          <PageLink href="/terms" className="type-label inline-flex min-h-11 items-center text-primary">전체 용어 둘러보기</PageLink>
        </div>
      )}
    </>
  );
}
