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
  return {
    title: term.nameKo + " (" + term.nameEn + ")",
    description: term.definition,
  };
}

export default async function TermPage({ params }: Props) {
  const term = findTerm((await params).slug);
  if (!term) notFound();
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
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,424px)_1fr]">
        <section aria-label="동작 예시" className="grid gap-4 rounded-xl bg-mist p-4 md:p-6">
          <TermPreview slug={term.slug} />
          <p>{term.example}</p>
        </section>
        <div className="grid min-w-0 gap-6">
          <section className="grid gap-2">
            <h2 className="type-h3">언제 쓰나요?</h2>
            <p>{term.useCase}</p>
          </section>
          <section className="grid gap-4 rounded-lg border p-4 md:p-6" aria-labelledby="prompt">
            <div className="grid gap-2">
              <h2 id="prompt" className="type-h3">AI 요청문</h2>
              <p className="type-small text-slate">[ ] 안을 내 화면에 맞게 바꿔 보세요.</p>
            </div>
            <p className="whitespace-pre-wrap select-text">{term.prompt}</p>
            <CopyButton text={term.prompt} />
          </section>
          <section className="grid gap-2">
            <h2 className="type-h3">비슷한 용어와 어떻게 다른가요?</h2>
            <p>{term.comparisons}</p>
            <div className="flex flex-wrap gap-4">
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
          <section className="grid gap-2 border-t pt-6">
            <h2 className="type-label">출처</h2>
            <ul className="type-small grid gap-2 text-slate">
              {term.sources.map(({ url, title }) => (
                <li key={url}><a className="underline underline-offset-4 hover:text-primary" href={url}>{title}</a></li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
