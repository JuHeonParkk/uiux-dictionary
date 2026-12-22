import { PageLink } from "@/components/layout/page-link";
import { comparisonFor, pairLabel } from "@/data/comparisons";
import { ArrowRight, ArrowUpRight, CodeXml } from "lucide-react";
import { ShareLink } from "@/components/ui/share-link";
import { pageMetadata, siteOrigin } from "@/lib/site";
import { Practice, type PracticeSlug } from "@/features/term-preview/practice";
import { SortPractice } from "@/features/term-preview/sort-practice";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { categories } from "@/data/categories";
import { findTerm, terms, type TermSlug } from "@/data/terms";
import { BookmarkButton } from "@/features/bookmarks/bookmarks";
import { CopyButton } from "@/features/prompt/copy-button";
import { RelatedLink, SearchReturnLink } from "@/features/search/search-links";
import { TermPreview } from "@/features/term-preview/term-preview";

const hints = {
  modal: "파일 삭제를 누른 뒤 Esc로 취소하거나 삭제하고 복원해 보세요.",
  drawer: "메뉴를 열고 다른 편지함으로 이동해 보세요.",
  accordion: "질문을 눌러 답변을 펼치거나 접어 보세요.",
  tabs: "리뷰를 선택하거나 좌우 방향키로 탭을 바꿔 보세요.",
  toast: "예시 저장을 누르고 알림이 보이는 동안 메모를 편집해 보세요. 실제로 저장되지는 않아요.",
  snackbar: "예시 파일을 삭제한 뒤 알림의 실행 취소를 눌러 보세요.",
  checkbox: "이메일과 문자를 함께 선택해 보세요.",
  "radio-button": "빠른 배송을 고르면 일반 배송 선택이 풀려요.",
  select: "국가 목록을 열고 한 곳을 선택해 보세요.",
} satisfies Record<PracticeSlug, string>;

function hasPractice(slug: TermSlug): slug is PracticeSlug {
  return Object.hasOwn(hints, slug);
}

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
  const entry = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.nameKo, alternateName: [term.nameEn, ...term.aliases],
    description: term.definition, termCode: term.slug,
    url: siteOrigin + "/terms/" + term.slug,
    inDefinedTermSet: { "@type": "DefinedTermSet", name: "UIlingo", url: siteOrigin + "/terms" },
  };
  const category = categories.find(({ id }) => id === term.category);
  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(entry).replace(/</g, "\\u003c") }} />
      <Suspense fallback={<Skeleton className="h-11 w-24 motion-safe:animate-pulse" />}>
        <SearchReturnLink />
      </Suspense>
      <div className="grid gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="type-h2 flex flex-wrap items-baseline gap-2 md:type-h1">
            {term.nameKo}
            <span lang="en" className="type-lead text-slate">{term.nameEn}</span>
          </h1>
          <Badge>{category?.name}</Badge>
          <BookmarkButton slug={term.slug} name={term.nameKo} />
          <ShareLink href={"/terms/" + term.slug} />
        </div>
        <p className="type-body md:type-lead">{term.definition}</p>
      </div>
      <div className="grid items-start gap-6 md:grid-cols-[minmax(0,344px)_minmax(0,1fr)]">
        {term.slug === "bottom-sheet" ? <SortPractice /> : hasPractice(term.slug) ? (
          <Practice slug={term.slug} hint={hints[term.slug]} />
        ) : (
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
          <section className="grid min-w-0 gap-4 rounded-lg border bg-mist p-4 max-sm:leading-7" aria-labelledby="prompt">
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
            <PageLink prefetch={false} href={"/compare?pair=" + topic.pair}
              className="type-label inline-flex min-h-11 items-center gap-2 text-primary hover:underline">
              {pairLabel(topic.cases.map(({ slug }) => findTerm(slug)?.nameKo ?? slug))} 비교
              <ArrowRight size={16} aria-hidden="true" />
            </PageLink>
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
