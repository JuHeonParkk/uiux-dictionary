import { ArrowLeft, SlidersHorizontal, X } from "lucide-react";

// 홈의 정적 예시를 하나의 이미지로 읽고 그림 속 조작에는 포커스를 주지 않는다.
export function BottomSheetExample() {
  return (
    <div
      role="img"
      aria-label="바텀 시트 예시. 상품 목록 아래에서 정렬 기준을 선택하는 패널이 올라옵니다."
      className="relative hidden h-88 w-[27rem] shrink-0 @[62rem]:block"
    >
      <div className="absolute top-10 left-14 h-76 w-74 rounded-xl bg-primary" />
      <div className="absolute top-4 left-8 w-74 overflow-clip rounded-xl bg-background text-foreground">
        <div className="relative grid gap-2 bg-cloud p-4 text-slate after:absolute after:inset-0 after:bg-midnight/32">
          <div className="flex min-h-6 items-center justify-between">
            <span className="type-label-sm">상품 목록</span>
            <span className="type-small flex items-center gap-2">
              <SlidersHorizontal size={16} aria-hidden="true" />
              정렬
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((item) => <span className="h-9 rounded-md bg-paper" key={item} />)}
          </div>
        </div>
        <div className="grid gap-2 p-4">
          <span className="h-1 w-10 justify-self-center rounded-full bg-cloud" />
          <div className="type-label flex min-h-8 items-center justify-between">
            정렬 기준
            <X aria-hidden="true" className="text-slate" size={20} />
          </div>
          <div className="type-label-sm flex min-h-8 items-center gap-2 text-primary">
            <span className="grid size-[18px] place-items-center rounded-full border-2 border-primary">
              <span className="size-2 rounded-full bg-primary" />
            </span>
            추천순
          </div>
          <div className="type-small flex min-h-8 items-center gap-2">
            <span className="size-[18px] rounded-full border-2 border-input" />
            최신순
          </div>
          <span className="type-label-sm grid min-h-10 place-items-center rounded-md bg-primary text-primary-foreground">
            적용
          </span>
        </div>
      </div>
      <div className="absolute top-[5.75rem] left-[17.75rem] grid w-max justify-items-end gap-2">
        <span className="type-label flex min-h-12 items-center gap-2 rounded-lg bg-mint px-4 text-ink">
          <ArrowLeft aria-hidden="true" size={18} />
          바텀 시트
        </span>
        <span className="type-code grid min-h-8 place-items-center rounded-sm bg-midnight px-2 text-paper" lang="en">
          Bottom Sheet
        </span>
      </div>
    </div>
  );
}
