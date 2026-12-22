"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageLink } from "@/components/layout/page-link";
import { useSearchParams } from "next/navigation";
import { TermPreview } from "@/features/term-preview/term-preview";
import type { ComparisonView } from "./comparison-view";

export function Comparison({ topics }: { topics: ComparisonView[] }) {
  const params = useSearchParams();
  const current = topics.find((topic) => topic.pair === params.get("pair")) ?? topics[0];
  const [title, description] = current.summary.split("\n");

  return (
    <>
      <nav aria-label="비교 주제" className="flex flex-wrap gap-2">
        {topics.map(({ pair, label }) => (
          <PageLink
            key={pair}
            href={"/compare?pair=" + pair}
            scroll={false}
            aria-current={pair === current.pair ? "page" : undefined}
            className="type-label-sm inline-flex min-h-11 items-center rounded-full border px-4 py-2 transition-colors hover:border-primary hover:text-primary aria-current:border-primary aria-current:bg-selected aria-current:text-primary aria-current:underline aria-current:underline-offset-4"
          >
            {label}
          </PageLink>
        ))}
      </nav>
      <section aria-live="polite" aria-atomic="true" className="grid gap-2 rounded-xl bg-midnight p-6 text-paper">
        <h2 className="type-h3 md:type-h2">{title}</h2>
        <p className="text-cloud">{description}</p>
      </section>
      <div key={current.pair} className="grid items-start gap-6 md:grid-cols-2">
        {current.cases.map((item, index) => (
          <section key={item.slug} className="grid min-w-0 gap-2">
            <h2 className="type-h3 flex flex-wrap items-baseline gap-2">
              {item.nameKo} <span className="type-term text-slate" lang="en">{item.nameEn}</span>
            </h2>
            <div className={index ? "rounded-lg bg-success-surface p-4" : "rounded-lg bg-selected p-4"}>
              <TermPreview slug={item.preview} comparison />
            </div>
            <h3 className="type-label">{item.question}</h3>
            <p>{item.scene}</p>
            <PageLink href={"/terms/" + item.slug}
              className="type-label-sm inline-flex min-h-11 w-fit items-center gap-2 text-primary hover:underline">
              {item.nameKo} 상세 보기 <ArrowRight aria-hidden="true" size={16} />
            </PageLink>
          </section>
        ))}
      </div>
      <section className="grid gap-2 border-t pt-6">
        <h2 className="type-h3">AI에게 이렇게 말해 보세요</h2>
        <p>“{current.examplePrompt}”</p>
        <ul aria-label="출처" className="type-small flex flex-wrap gap-4">
          {current.sources.map(({ title, url }) => (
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
