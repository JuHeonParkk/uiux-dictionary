import type { Metadata } from "next";
import { Layers, Palette } from "lucide-react";
import { notFound } from "next/navigation";
import TermDetailSkeleton from "@/app/terms/[slug]/loading";
import { DictionaryLoader } from "@/components/brand/dictionary-loader";
import { ComparisonSkeleton } from "@/features/compare/comparison-skeleton";
import { TermListSkeleton } from "@/features/search/term-list-skeleton";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { homeExamples } from "@/data/terms";
import { ControlExamples } from "./control-examples";

export const metadata: Metadata = {
  title: "디자인 시스템",
  robots: { index: false },
};

const colors = [
  ["Cobalt", "bg-cobalt"], ["Midnight", "bg-midnight"],
  ["Mint", "bg-mint"], ["Paper", "bg-paper"],
  ["Ink", "bg-ink"], ["Slate", "bg-slate"],
  ["Mist", "bg-mist"], ["Cloud", "bg-cloud"],
];

const [{ term, phrase }] = homeExamples;
const typography = [
  ["Display", "type-display", "매일 보는 UI,"],
  ["Heading 1", "type-h1", "정확한 이름으로."],
  ["Heading 2", "type-h2", "전체 용어"],
  ["Heading 3", "type-h3", term.nameKo],
  ["Body Large", "type-lead", phrase],
  ["Body", "type-body", term.definition],
  ["Body Small", "type-small", "다른 용어와 비교해 보세요."],
  ["Label", "type-label", "요청문 복사"],
  ["Label Small", "type-label-sm", "오버레이"],
  ["Caption", "type-caption", "검색 결과"],
  ["Term", "type-term", term.nameEn],
  ["Code", "type-code", `/terms/${term.slug}`],
  ["Wordmark", "type-wordmark", "UIlingo"],
  ["Brand", "type-brand", "UIlingo"],
];

export default function DesignSystem() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <>
      <SiteHeader links={[
        { label: "컴포넌트", href: "#controls", icon: Layers },
        { label: "스타일", href: "#styles", icon: Palette },
      ]} />
      <main id="main" tabIndex={-1} className="page-width flex flex-1 flex-col gap-6 py-6">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="type-h2 md:type-h1">디자인 시스템</h1>
          <Badge>개발용</Badge>
        </div>
        <section id="controls" aria-label="컴포넌트" className="scroll-mt-6">
          <ControlExamples prompt={term.prompt} />
        </section>
        <section id="loading" className="grid scroll-mt-6 gap-4 border-t pt-6">
          <h2 className="type-h2">로딩 상태</h2>
          <button type="button" popoverTarget="book-loader"
            className="type-label min-h-12 w-fit rounded-md bg-primary px-4 text-paper hover:bg-action-hover">
            전체 화면 로딩 보기
          </button>
          <div id="book-loader" popover="auto" className="fixed inset-0 size-full bg-midnight text-paper">
            <DictionaryLoader />
            <button type="button" popoverTarget="book-loader" popoverTargetAction="hide"
              className="type-label-sm fixed top-4 right-4 z-60 min-h-11 rounded-md border px-4 focus-visible:outline-mint">
              닫기
            </button>
          </div>
          {[
            { name: "전체 용어", example: <div className="max-w-[824px]"><TermListSkeleton /></div> },
            { name: "용어 상세", example: <TermDetailSkeleton /> },
            { name: "용어 비교", example: <ComparisonSkeleton /> },
          ].map(({ name, example }) => (
            <details key={name}>
              <summary className="type-label min-h-11 cursor-pointer py-2">{name} 스켈레톤</summary>
              {example}
            </details>
          ))}
        </section>
        <section id="styles" className="grid scroll-mt-6 gap-4 border-t pt-6">
          <h2 className="type-h2">브랜드 색상</h2>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {colors.map(([name, color]) => (
              <li key={name} className="grid gap-2">
                <div className={`h-16 rounded-lg border ${color}`} />
                <span className="type-term">{name}</span>
                <code className="type-code text-slate">{color}</code>
              </li>
            ))}
          </ul>
        </section>
        <section className="grid gap-6 border-t pt-6 md:grid-cols-2">
          <div className="grid content-start gap-4">
            <h2 className="type-h2">간격</h2>
            <ul className="grid gap-2">
              {[
                ["8px", "w-2", "같은 묶음 안"],
                ["16px", "w-4", "기본 안쪽 여백"],
                ["24px", "w-6", "묶음 사이"],
              ].map(([size, width, usage]) => (
                <li key={size} className="grid grid-cols-[3rem_24px_1fr] items-center gap-4">
                  <code className="type-term">{size}</code>
                  <span className={`h-6 bg-primary ${width}`} />
                  <span className="type-small">{usage}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid content-start gap-4">
            <h2 className="type-h2">모서리</h2>
            <ul className="flex flex-wrap gap-4">
              {[
                ["4px", "rounded-sm"], ["8px", "rounded-md"],
                ["12px", "rounded-lg"], ["16px", "rounded-xl"], ["Pill", "rounded-full"],
              ].map(([size, radius]) => (
                <li key={size} className="grid gap-2">
                  <span className={`h-12 w-16 border border-primary bg-selected ${radius}`} />
                  <code className="type-term">{size}</code>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="grid gap-4 border-t pt-6">
          <h2 className="type-h2">타이포그래피</h2>
          <dl className="grid gap-4">
            {typography.map(([label, style, example]) => (
              <div key={label} className="grid items-center gap-2 sm:grid-cols-[10rem_1fr]">
                <dt className="grid gap-2">
                  <span className="type-label-sm">{label}</span>
                  <code className="type-code text-slate">{style}</code>
                </dt>
                <dd className={style}>{example}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
