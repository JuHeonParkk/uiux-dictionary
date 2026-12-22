"use client";

import { PageLink } from "@/components/layout/page-link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { DictionaryLoader } from "@/components/brand/dictionary-loader";
import { DictionarySearch } from "./dictionary-search";
import { rememberSearch } from "./recent-searches";
import { createTermSearch, termsHref, type SearchData } from "@/lib/search";

const mobile = "(width < 48rem)";

function subscribe(callback: () => void) {
  const media = window.matchMedia(mobile);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function HomeSearch({ examples, data }: { examples: string[]; data: SearchData }) {
  const search = useMemo(() => createTermSearch(data), [data]);

  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const compact = useSyncExternalStore(subscribe, () => window.matchMedia(mobile).matches, () => false);

  // 서버가 그린 검색창에 미리 입력한 값이 첫 렌더링에서 지워지지 않게 한다.
  useLayoutEffect(() => {
    const value = input.current?.value;
    if (value) setQuery(value);
  }, []);

  return (
    <div className="grid w-full min-w-0 gap-2">
      {pending && <DictionaryLoader />}
      <DictionarySearch
        inputRef={input}
        candidates={query.trim() ? search(query).matches : []}
        action="/terms"
        label="용어 검색"
        placeholder={compact ? "어떤 UI를 찾으세요?" : undefined}
        value={query}
        onValueChange={setQuery}
        onSearch={(value) => startTransition(() => router.push(termsHref(value)))}
      />
      <ul aria-label="검색 예문" className="flex flex-wrap gap-2">
        {examples.map((phrase, index) => (
          <li key={phrase} className={index > 1 ? "hidden md:block" : undefined}>
            <PageLink
              className="type-caption flex min-h-11 md:type-small items-center rounded-full bg-inverse px-2 py-2 md:px-4 transition-colors hover:bg-selected hover:text-ink focus-visible:outline-focus-inverse"
              href={termsHref(phrase)}
              onClick={() => rememberSearch(phrase)}
              prefetch={false}
            >
              {phrase}
            </PageLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
