import { ImageResponse } from "next/og";
import { categories } from "@/data/categories";
import type { Term } from "@/data/terms";

export function renderCard(term: Term, font: Buffer) {
  const category = categories.find(({ id }) => id === term.category)?.name;
  return new ImageResponse(
    <div lang="ko-KR" style={{
      display: "flex", flexDirection: "column", width: "100%", height: "100%",
      padding: 72, background: "#11234b", color: "#ffffff", fontFamily: "UIlingo", fontWeight: 700,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 44 }}>
          <svg width="64" height="64" viewBox="0 0 64 64" style={{ marginRight: 16 }}>
            <rect width="64" height="64" rx="16" fill="#334fe1" />
            <path d="M32 47Q26 42 14 43V17Q26 16 32 21Q38 16 50 17V43Q38 42 32 47V21" fill="none" stroke="#fff" strokeWidth="3" />
          </svg>
          UIlingo
        </div>
        <div style={{ fontSize: 32, color: "#dce2ef" }}>{category}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
        <div style={{ fontSize: term.nameKo.length > 12 ? 72 : 96, lineHeight: 1.2 }}>{term.nameKo}</div>
        <div style={{ fontSize: 44, marginTop: 16, color: "#76ebc6" }}>{term.nameEn}</div>
      </div>
      <div style={{ display: "flex", fontSize: 32, lineHeight: 1.45, color: "#edf1ff", wordBreak: "keep-all" }}>
        {term.definition}
      </div>
    </div>,
    {
      width: 1200, height: 630,
      fonts: [{ name: "UIlingo", data: font, style: "normal", weight: 700 }],
    },
  );
}
