"use client";

import { ArrowRight, RotateCcw, SearchX } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { FilterGroup } from "@/components/ui/filter-group";
import { DictionarySearch } from "./dictionary-search";
import { rememberSearch } from "./recent-searches";
import { categories, type CategoryId } from "@/data/categories";
import { createTermSearch, termsHref, type SearchData } from "@/lib/search";
import { BackToTop } from "./list-position";
import { ResultList } from "./result-list";
import { useSearchConditions } from "./use-search-conditions";

const options = [
  { value: "", label: "전체" },
  ...categories.map(({ id, name }) => ({ value: id, label: name })),
] as const;

type TermSearchProps = {
  data: SearchData;
  example: string;
};

export function TermSearch({ data, example }: TermSearchProps) {
  const { query, category } = useSearchConditions();
  const searchTerms = useMemo(() => createTermSearch(data), [data]);
  const { matches, suggestions } = useMemo(() => searchTerms(query, category), [searchTerms, query, category]);
  const outside = useMemo(() => category && query.trim() && !matches.length
    ? searchTerms(query).matches.length : 0, [category, searchTerms, matches.length, query]);
  const searchInput = useRef<HTMLInputElement>(null);
  const active = Boolean(query.trim() || category);

  // 주소 전환을 기다리는 동안에도 입력과 커서 위치를 즉시 유지한다.
  const [draft, setDraft] = useState({ from: query, value: query });
  if (draft.from !== query) setDraft({ from: query, value: query });

  function update(value: string, filter: CategoryId | "") {
    setDraft({ from: query, value });
    const href = termsHref(value, filter);
    if (window.location.pathname + window.location.search !== href) {
      window.history.replaceState(null, "", href);
      if (window.scrollY > window.innerHeight / 2) window.scrollTo(0, 0);
    }
  }

  function restart(value = "") {
    if (value) rememberSearch(value);
    update(value, "");
    searchInput.current?.focus();
  }

  return (
    <>
      <div className="grid gap-4">
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
          <h1 className="type-h2 md:type-h1">{active ? "용어 찾기" : "전체 용어"}</h1>
          {active && (
            <Button variant="ghost" size="sm" onClick={() => restart()}>
              <RotateCcw size={16} aria-hidden="true" />초기화
            </Button>
          )}
        </div>
        <div className="grid min-w-0 gap-2 md:gap-4">
          <DictionarySearch
            candidates={draft.value === query ? matches : searchTerms(draft.value, category).matches}
            label="용어 검색"
            placeholder="어떤 UI를 찾으세요?"
            inputRef={searchInput}
            value={draft.value}
            onValueChange={(value) => update(value, category)}
            onSearch={(value) => update(value, category)}
          />
          <FilterGroup
            label="분류"
            options={options}
            value={category}
            onValueChange={(value) => update(draft.value, value)}
          />
        </div>
      </div>
      <section className="grid min-w-0 gap-4 border-t pt-6" aria-labelledby="results">
        <div role="status" aria-atomic="true">
          <h2 id="results" className="type-h3 inline-flex flex-wrap items-baseline gap-2 md:type-h2">
            {active ? "검색 결과" : "요소 둘러보기"}{" "}
            <span className="type-h3 text-primary tabular-nums">{matches.length}개</span>
          </h2>
        </div>
        {matches.length ? (
          <ResultList key={JSON.stringify([query, category])} items={matches} query={query} category={category} mode={query.trim() ? "search" : "gallery"} />
        ) : (
          <div className="grid justify-items-start gap-6 rounded-xl bg-mist p-6">
            <div className="grid gap-2">
              <SearchX className="text-slate" size={32} aria-hidden="true" />
              <h3 className="type-h3">일치하는 용어가 없어요</h3>
              <p className="text-slate">더 짧게 입력하거나 위치, 모양, 동작을 바꿔서 설명해 보세요.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {outside ? (
                <Button onClick={() => update(query, "")}>모든 분류에서 {outside}개 보기</Button>
              ) : (
                <Button onClick={() => restart(example)}>“{example}” 검색</Button>
              )}
              <Button variant="link" onClick={() => restart()}>
                전체 용어 둘러보기 <ArrowRight aria-hidden="true" size={18} />
              </Button>
            </div>
          </div>
        )}
      </section>
      {matches.length > 2 && <BackToTop />}
      {!matches.length && suggestions.length > 0 && (
        <section className="grid gap-2" aria-label="비슷한 검색어">
          <h2 className="type-h3">이 용어를 찾으셨나요?</h2>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((term) => (
              <Button key={term.slug} variant="secondary" onClick={() => {
                rememberSearch(term.nameKo);
                update(term.nameKo, category);
              }}>{term.nameKo}</Button>
            ))}
          </div>
        </section>
      )}
      {matches.length > 0 && suggestions.length > 0 && (
        <section className="grid gap-2" aria-labelledby="suggestions">
          <h2 id="suggestions" className="type-h3">함께 살펴볼 용어</h2>
          <ResultList items={suggestions} query={query} category={category} mode="related" />
        </section>
      )}
    </>
  );
}
