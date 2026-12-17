import { Palette } from "lucide-react";
import { BottomSheetExample } from "@/components/brand/bottom-sheet-example";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { homeExamples } from "@/data/terms";

const links = process.env.NODE_ENV === "development"
  ? [{ label: "디자인 시스템", href: "/design-system", icon: Palette }]
  : [];

export default function Home() {
  return (
    <>
      <SiteHeader links={links} />
      <main id="main" tabIndex={-1} className="flex flex-1 items-center bg-midnight py-6 text-paper">
        <div className="page-width @container flex items-center justify-between gap-6">
          <div className="grid max-w-[616px] justify-items-start gap-6">
            <div className="grid gap-2">
              <p className="type-label-sm text-mint">개발자를 위한 UI/UX 사전</p>
              <h1 className="type-h1 grid gap-2 text-balance md:type-display">
                <span>매일 보는 UI,</span>
                <span className="text-mint">정확한 이름으로.</span>
              </h1>
            </div>
            <div className="grid justify-items-start gap-2">
              <Badge className="bg-inverse text-paper">서비스 준비 중</Badge>
              <p className="type-body text-balance text-cloud md:type-lead">
                ‘{homeExamples[0].phrase}’처럼 일상 표현으로 UI를 찾고, 용어에 맞는 AI 요청문을 복사할 수 있어요.
              </p>
            </div>
          </div>
          <BottomSheetExample />
        </div>
      </main>
    </>
  );
}
