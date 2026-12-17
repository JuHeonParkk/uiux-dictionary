import type { Metadata } from "next";
import "@fontsource-variable/noto-sans-kr";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "UIlingo | 개발자를 위한 UI/UX 사전",
    template: "%s | UIlingo",
  },
  description: "일상 표현으로 UI 요소를 찾고, 비슷한 용어의 차이와 AI 요청문을 확인하세요.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
