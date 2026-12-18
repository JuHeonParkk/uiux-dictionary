import { comparisons, pairLabel } from "@/data/comparisons";
import { findTerm } from "@/data/terms";

// 상세 본문은 서버에서 조회하고 비교 화면에서 쓰는 필드만 전달한다.
export function comparisonViews() {
  return comparisons.map(({ pair, summary, examplePrompt, cases, sources, terms }) => {
    const sides = cases.map((item, index) => {
      const term = findTerm(terms[index]);
      if (!term || item.preview !== term.slug) throw new Error("비교 용어 연결을 확인하세요. " + pair);
      const { nameKo, nameEn, slug } = term;
      return { ...item, nameKo, nameEn, slug };
    });
    return {
      pair, summary, examplePrompt, sources,
      label: pairLabel(sides.map(({ nameKo }) => nameKo)),
      cases: sides,
    };
  });
}

export type ComparisonView = ReturnType<typeof comparisonViews>[number];
