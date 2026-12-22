"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageLink } from "@/components/layout/page-link";
import { useSearchParams } from "next/navigation";
import { TermPreview } from "@/features/term-preview/term-preview";
import { buttonVariants } from "@/components/ui/button";
import { ShareLink } from "@/components/ui/share-link";
import { CustomComparison, type CompareTerm } from "./custom-comparison";
import type { ComparisonView } from "./comparison-view";

export function Comparison({ topics, items }: { topics: ComparisonView[]; items: CompareTerm[] }) {
  const params = useSearchParams();
  const custom = params.has("left") || params.has("right") || params.has("custom");
  const left = params.get("left") ?? "";
  const right = params.get("right") ?? "";
  const current = topics.find((topic) => topic.pair === params.get("pair")) ?? topics[0];

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <PageLink href="/compare" prefetch={false} scroll={false} aria-current={custom ? undefined : "page"}
          className={buttonVariants({ variant: custom ? "outline" : "default" })}>추천 비교</PageLink>
        <PageLink href="/compare?custom=1" prefetch={false} scroll={false} aria-current={custom ? "page" : undefined}
          className={buttonVariants({ variant: custom ? "default" : "outline" })}>직접 비교</PageLink>
        {!custom && <ShareLink href={"/compare?pair=" + current.pair} />}
      </div>
      {custom ? (
        <CustomComparison key={JSON.stringify([left, right])} items={items} left={left} right={right} />
      ) : <RecommendedComparison topics={topics} current={current} />}
    </>
  );
}

function RecommendedComparison({ topics, current }: { topics: ComparisonView[]; current: ComparisonView }) {
  const [title, description] = current.summary.split("\n");
  return (
    <>
      <nav aria-label="비교 주제" className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {topics.map(({ pair, label }) => (
          <PageLink
            key={pair}
            prefetch={false}
            href={"/compare?pair=" + pair}
            scroll={false}
            aria-current={pair === current.pair ? "page" : undefined}
            className="type-label-sm flex min-h-11 items-center justify-center rounded-md border p-2 text-center text-balance transition-colors hover:border-primary hover:text-primary aria-[current=page]:border-primary aria-[current=page]:bg-selected aria-[current=page]:text-primary aria-[current=page]:ring-1 aria-[current=page]:ring-primary aria-[current=page]:ring-inset"
          >
            {label}
          </PageLink>
        ))}
      </nav>
      <section aria-live="polite" aria-atomic="true" className="grid gap-2 rounded-xl bg-midnight p-4 text-on-midnight md:p-6">
        <h2 className="type-h3 md:type-h2">{title}</h2>
        <p className="text-on-midnight-muted">{description}</p>
      </section>
      <div key={current.pair} className="grid gap-6 md:grid-cols-2">
        {current.cases.map((item, index) => (
          <section key={item.slug} className="grid min-w-0 gap-2 max-md:border-b max-md:pb-4 md:row-span-3 md:grid-rows-subgrid">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="type-h3 flex flex-wrap items-baseline gap-2">
                {item.nameKo} <span className="type-term text-slate" lang="en">{item.nameEn}</span>
              </h2>
              <PageLink href={"/terms/" + item.slug}
                className="type-label-sm inline-flex min-h-11 items-center gap-2 text-primary hover:underline">
                <span className="sr-only">{item.nameKo}</span>상세 보기 <ArrowRight aria-hidden="true" size={16} />
              </PageLink>
            </div>
            <div className="grid content-start gap-2">
              <h3 className="type-label">{item.question}</h3>
              <p className="text-pretty text-slate">{item.scene}</p>
            </div>
            <div className={index ? "rounded-lg bg-success-surface p-4" : "rounded-lg bg-selected p-4"}>
              <TermPreview slug={item.slug} comparison />
            </div>
          </section>
        ))}
      </div>
      <section className="grid gap-2 border-t pt-6">
        <h2 className="type-h3">AI에게 이렇게 말해 보세요</h2>
        <p>“{current.examplePrompt}”</p>
        <ul aria-label="출처" className="type-small flex flex-wrap gap-4">
          {current.cases.map(({ source: { title, url } }) => (
            <li key={url}>
              <a href={url} className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline">
                {title} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
