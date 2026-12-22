"use client";

import { ArrowLeftRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { PageLink } from "@/components/layout/page-link";
import { Button, buttonVariants } from "@/components/ui/button";
import { ShareLink } from "@/components/ui/share-link";
import type { Term } from "@/data/terms";
import { TermPreview } from "@/features/term-preview/term-preview";

export type CompareTerm = Pick<Term, "slug" | "nameKo" | "nameEn" | "definition" | "useCase">;

function normalize(value: string) {
  return value.toLowerCase().replace(/[\s_-]/g, "");
}

function Picker({ label, value, items, onChange }: {
  label: string; value: string; items: CompareTerm[]; onChange: (slug: string) => void;
}) {
  const [query, setQuery] = useState("");
  const matches = items.filter((term) =>
    [term.nameKo, term.nameEn].some((name) => normalize(name).includes(normalize(query))));
  return (
    <fieldset className="min-w-0">
      <legend className="type-label pb-2">{label}</legend>
      <div className="grid min-w-0 gap-2">
        <input type="search" value={query} placeholder="한글 또는 영어로 검색" aria-label={label + " 검색"}
          className="min-h-12 min-w-0 rounded-md border border-input bg-background px-4"
          onChange={(event) => {
            setQuery(event.target.value);
            onChange("");
          }} />
        <select value={value} aria-label={label + " 선택"} onChange={(event) => onChange(event.target.value)}
          className="min-h-12 w-full min-w-0 rounded-md border border-input bg-background px-2">
          <option value="">{matches.length ? "용어 선택 (" + matches.length + "개)" : "검색 결과 없음"}</option>
          {matches.map((item) => (
            <option key={item.slug} value={item.slug}>{item.nameKo} · {item.nameEn}</option>
          ))}
        </select>
      </div>
    </fieldset>
  );
}

export function CustomComparison({ items, left, right }: {
  items: CompareTerm[]; left: string; right: string;
}) {
  const [reset, setReset] = useState(0);
  const [first, setFirst] = useState(left);
  const [second, setSecond] = useState(right);
  const a = items.find((term) => term.slug === left);
  const b = items.find((term) => term.slug === right);
  const href = (l: string, r: string) => "/compare?left=" + l + "&right=" + r;
  const same = first && first === second;
  const show = a && b && a !== b;
  const changed = first !== left || second !== right;
  return (
    <>
      <div className="grid gap-4">
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <Picker key={"first" + reset} label="첫 번째 용어" value={first} items={items} onChange={setFirst} />
          <Picker key={"second" + reset} label="두 번째 용어" value={second} items={items} onChange={setSecond} />
        </div>
        {same && <p role="alert" className="text-destructive">서로 다른 용어를 선택해 주세요.</p>}
        <div className="flex flex-wrap items-start gap-2">
          <Button disabled={!first || !second || !!same || !changed}
            onClick={() => window.history.pushState(null, "", href(first, second))}>비교하기</Button>
          {show && !changed && (
            <PageLink className={buttonVariants({variant: "outline"})} scroll={false} href={href(right, left)}>
              <ArrowLeftRight size={18} aria-hidden="true" />순서 바꾸기
            </PageLink>
          )}
          <Button variant="ghost" onClick={() => {
            setFirst(""); setSecond(""); setReset(reset + 1);
            if (left || right) window.history.pushState(null, "", "/compare?custom=1");
          }}><RotateCcw size={16} aria-hidden="true" />초기화</Button>
          {show && !changed && <ShareLink href={href(left, right)} />}
        </div>
      </div>
      {show && !changed && (
        <div aria-live="polite" className="grid min-w-0 gap-6 border-t pt-6 md:grid-cols-2">
          {[a, b].map((term) => (
            <section key={term.slug} className="grid min-w-0 gap-4 md:row-span-4 md:grid-rows-subgrid">
              <h2 className="type-h3 flex flex-wrap items-baseline gap-2">
                {term.nameKo}<span lang="en" className="type-term text-slate">{term.nameEn}</span>
              </h2>
              <p>{term.definition}</p>
              <div className="rounded-lg bg-mist p-4"><TermPreview slug={term.slug} /></div>
              <div className="grid content-start gap-2">
                <h3 className="type-label">언제 쓰나요?</h3>
                <p className="text-slate">{term.useCase}</p>
                <PageLink href={"/terms/" + term.slug} className="type-label inline-flex min-h-11 items-center text-primary">
                  {term.nameKo} 상세 보기
                </PageLink>
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
