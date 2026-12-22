import { comparisons, pairLabel } from "@/data/comparisons";
import { findTerm } from "@/data/terms";

// 용어 이름, 애니메이션과 대표 출처는 같은 상세 데이터에서 가져온다.
export function comparisonViews() {
  return comparisons.map(({ pair, summary, examplePrompt, cases }) => {
    const sides = cases.map((item) => {
      const term = findTerm(item.slug);
      if (!term) throw new Error("비교 용어 연결을 확인하세요. " + pair);
      return { ...item, nameKo: term.nameKo, nameEn: term.nameEn, source: term.sources[0] };
    });
    return {
      pair, summary, examplePrompt,
      label: pairLabel(sides.map(({ nameKo }) => nameKo)),
      cases: sides,
    };
  });
}

export type ComparisonView = ReturnType<typeof comparisonViews>[number];
