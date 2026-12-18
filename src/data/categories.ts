// 배열 순서가 분류 필터의 표시 순서입니다.
export const categories = [
  { id: "layout", name: "레이아웃" },
  { id: "navigation", name: "탐색" },
  { id: "input", name: "입력" },
  { id: "overlay", name: "오버레이" },
  { id: "feedback", name: "상태와 피드백" },
  { id: "ux", name: "UX와 접근성" },
  { id: "design", name: "디자인 기초" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
