import Link from "next/link";
import { comparisonFor, pairLabel } from "@/data/comparisons";
import { ArrowRight, ArrowUpRight, CodeXml } from "lucide-react";
import { pageMetadata } from "@/lib/site";
import { SortPractice } from "@/features/term-preview/sort-practice";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import { categories } from "@/data/categories";
import { findTerm, terms } from "@/data/terms";
import { CopyButton } from "@/features/prompt/copy-button";
import { RelatedLink, SearchReturnLink } from "@/features/search/search-links";
import { TermPreview } from "@/features/term-preview/term-preview";

type Props = PageProps<"/terms/[slug]">;

export function generateStaticParams() {
  return terms.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const term = findTerm((await params).slug);
  if (!term) notFound();
  return pageMetadata("/terms/" + term.slug, term.nameKo + " (" + term.nameEn + ")", term.definition);
}

export default async function TermPage({ params }: Props) {
  const term = findTerm((await params).slug);
  if (!term) notFound();
  const topic = comparisonFor(term.slug);
  const category = categories.find(({ id }) => id === term.category);
  return (
    <>
      <Suspense fallback={<div className="min-h-11" />}>
        <SearchReturnLink />
      </Suspense>
      <div className="grid gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="type-h2 flex flex-wrap items-baseline gap-2 md:type-h1">
            {term.nameKo}
            <span lang="en" className="type-lead text-slate">{term.nameEn}</span>
          </h1>
          <Badge>{category?.name}</Badge>
        </div>
        <p className="type-lead">{term.definition}</p>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,424px)_minmax(0,1fr)]">
        {term.slug === "bottom-sheet" ? <SortPractice /> : (
          <section aria-label="동작 예시" className="grid min-w-0 gap-4 rounded-xl bg-mist p-4 md:p-6">
            <TermPreview slug={term.slug} category={term.category} />
            <p>{term.example}</p>
          </section>
        )}
        <div className="grid min-w-0 gap-6">
          <section className="grid gap-2">
            <h2 className="type-h3">언제 쓰나요?</h2>
            <p className="text-pretty text-slate">{term.useCase}</p>
          </section>
          <section className="grid min-w-0 gap-4 rounded-lg border bg-mist p-4" aria-labelledby="prompt">
            <h2 id="prompt" className="type-h3 flex items-center gap-2">
              <CodeXml size={22} aria-hidden="true" className="text-primary" />AI 요청문
            </h2>
            <p className="whitespace-pre-wrap text-pretty select-text">{term.prompt}</p>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <p className="type-small text-slate">[ ] 안을 내 화면에 맞게 바꿔 보세요.</p>
              <CopyButton text={term.prompt} />
            </div>
          </section>
        </div>
      </div>
      <section className="grid gap-2 border-t pt-6">
        <h2 className="type-h3">비슷한 용어와 어떻게 다른가요?</h2>
        <p className="text-pretty text-slate">{term.comparisons}</p>
        <div className="flex flex-wrap gap-2">
          {topic && (
            <Link href={"/compare?pair=" + topic.pair}
              className="type-label inline-flex min-h-11 items-center gap-2 text-primary hover:underline">
              {pairLabel(topic.terms.map((slug) => findTerm(slug)?.nameKo ?? slug))} 비교
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
          {term.relatedSlugs.map((slug) => {
            const related = findTerm(slug);
            return related && (
              <Suspense key={slug} fallback={<span>{related.nameKo}</span>}>
                <RelatedLink slug={slug} name={related.nameKo} />
              </Suspense>
            );
          })}
        </div>
      </section>
      <section className="flex flex-wrap items-baseline gap-2">
        <h2 className="type-label-sm">출처</h2>
        <ul className="type-small flex min-w-0 flex-wrap gap-2">
          {term.sources.map(({ url, title }) => (
            <li key={url}>
              <a className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline" href={url}>
                {title}<ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
