import type { Metadata } from "next";

const url = new URL(process.env.SITE_URL || "http://localhost:3210");
if (!["http:", "https:"].includes(url.protocol) || url.username || url.password
  || url.pathname !== "/" || url.search || url.hash) {
  throw new Error("SITE_URL에는 서비스의 기본 주소만 지정하세요.");
}

export const siteOrigin = url.origin;
export const siteTitle = "UIlingo | 개발자를 위한 UI/UX 사전";
export const description = "일상 표현으로 UI 요소를 찾고, 비슷한 용어의 차이와 AI 요청문을 확인하세요.";

export function pageMetadata(path: string, title: string, summary = description): Metadata {
  const fullTitle = path === "/" ? siteTitle : title + " | UIlingo";
  const detail = path.startsWith("/terms/");
  const image = {
    url: detail ? path.replace("/terms/", "/og/") : "/uilingo-og.png",
    width: 1200,
    height: 630,
    alt: detail ? fullTitle : "UIlingo · 매일 보는 UI, 정확한 이름으로. 바텀 시트 예시",
  };
  return {
    title,
    description: summary,
    alternates: { canonical: path },
    openGraph: {
      type: "website", locale: "ko_KR", siteName: "UIlingo",
      title: fullTitle, description: summary, url: path, images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: summary, images: [image] },
  };
}
