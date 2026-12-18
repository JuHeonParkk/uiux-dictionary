import type { TermSlug } from "./terms";

type ComparisonCase = {
  question: string;
  scene: string;
  preview: "modal" | "dialog" | "bottom-sheet" | "drawer";
};

type Comparison = {
  pair: string;
  terms: readonly [TermSlug, TermSlug];
  summary: string;
  examplePrompt: string;
  cases: readonly [ComparisonCase, ComparisonCase];
  sources: readonly { title: string; url: string }[];
};

export const comparisons = [
  {
    pair: "modal-dialog",
    terms: ["modal", "dialog"],
    summary: "한 창이 모달이면서 다이얼로그일 수 있어요.\n모달은 배경 조작을 막는 방식이고, 다이얼로그는 대화나 안내에 쓰는 창이에요.",
    cases: [
      {
        question: "배경을 조작할 수 없나요?",
        scene: "삭제를 확인하거나 취소하기 전까지 원래 화면을 조작할 수 없다면 모달 방식이에요.",
        preview: "modal",
      },
      {
        question: "별도 창에서 응답을 받나요?",
        scene: "문서 찾기 창을 열어 둔 채 본문을 편집할 수 있다면 비모달 다이얼로그예요.",
        preview: "dialog",
      },
    ],
    examplePrompt: "삭제를 누르면 확인 다이얼로그를 열고, 취소하거나 삭제할 때까지 뒤쪽 목록을 조작할 수 없도록 모달로 만들어 줘.",
    sources: [
      { title: "W3C · 모달 다이얼로그", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
      { title: "MDN · dialog", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog" },
    ],
  },
  {
    pair: "bottom-sheet-drawer",
    terms: ["bottom-sheet", "drawer"],
    summary: "열리는 위치와 역할을 함께 보세요.\n바텀 시트는 아래에서 열려요. 드로어는 아래를 포함해 여러 방향에서 열릴 수 있어요.",
    cases: [
      {
        question: "아래에서 올라오나요?",
        scene: "목록을 보면서 정렬이나 공유 방식을 고르는 짧은 작업에 잘 맞아요.",
        preview: "bottom-sheet",
      },
      {
        question: "화면 가장자리에서 열리나요?",
        scene: "옆에서 열리는 탐색 메뉴가 대표적이에요. 라이브러리에 따라 하단에서도 열려요.",
        preview: "drawer",
      },
    ],
    examplePrompt: "정렬 옵션은 아래쪽 바텀 시트에, 전체 메뉴는 왼쪽에서 열리는 드로어에 넣어 줘.",
    sources: [
      { title: "Toss · BottomSheet", url: "https://tossmini-docs.toss.im/tds-mobile/components/bottom-sheet/" },
      { title: "MUI · Drawer", url: "https://mui.com/material-ui/react-drawer/" },
    ],
  },
] as const satisfies readonly Comparison[];

export function comparisonFor(slug: TermSlug) {
  return comparisons.find(({ terms }) => terms.some((id) => id === slug));
}

export function pairLabel(names: readonly string[]) {
  const last = names[0].charCodeAt(names[0].length - 1);
  const hasFinal = last >= 0xac00 && last <= 0xd7a3 && (last - 0xac00) % 28 !== 0;
  return names.join(hasFinal ? "과 " : "와 ");
}
