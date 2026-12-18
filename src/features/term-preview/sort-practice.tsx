"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const products = [
  { id: "01", name: "캔버스 백", price: "18,000원", color: "bg-success-surface" },
  { id: "02", name: "스틸 텀블러", price: "12,000원", color: "bg-notice-surface" },
  { id: "03", name: "포켓 노트", price: "4,500원", color: "bg-selected" },
];
const orders = {
  추천순: products,
  최신순: [products[1], products[0], products[2]],
};
type Order = keyof typeof orders;

export function SortPractice() {
  const [order, setOrder] = useState<Order>("추천순");
  const [draft, setDraft] = useState(order);
  const panel = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const dialog = panel.current;
    const frame = dialog?.parentElement;
    if (!dialog || !frame) return;
    // 최상위 레이어의 모달을 상품 예시 하단에 맞추고 작은 화면에서는 뷰포트 안에 둔다.
    function align() {
      if (!dialog || !frame) return;
      const rect = frame.getBoundingClientRect();
      const height = Math.min(rect.height, window.innerHeight);
      dialog.style.width = rect.width + "px";
      dialog.style.height = height + "px";
      dialog.style.left = rect.left + "px";
      dialog.style.top = Math.max(0, Math.min(rect.top, window.innerHeight - height)) + "px";
    }
    align();
    window.addEventListener("resize", align);
    dialog.showModal();
    dialog.querySelector<HTMLInputElement>("input:checked")?.focus();
    return () => {
      window.removeEventListener("resize", align);
    };
  }, [opened]);

  return (
    <section className="grid min-w-0 gap-2" aria-label="정렬 직접 해보기">
      <div className="rounded-xl bg-selected p-4 md:p-6">
        <div className="mx-auto grid max-w-[296px] gap-4 rounded-xl border bg-paper p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="type-label">상품 목록</h2>
            <Button ref={trigger} variant="secondary" size="sm" aria-haspopup="dialog" onClick={() => {
              setDraft(order);
              setOpened(true);
            }}>
              {order} · 정렬
            </Button>
          </div>
          <ol className="grid gap-4" aria-label="상품 목록" aria-live="polite">
            {orders[order].map((item) => (
              <li className="flex flex-wrap items-center gap-4" key={item.id}>
                <span className={"type-small grid size-14 place-items-center rounded-md " + item.color}>
                  {item.id}
                </span>
                <div>
                  <p className="type-label-sm">{item.name}</p>
                  <p className="type-caption text-slate">{item.price}</p>
                </div>
              </li>
            ))}
          </ol>
          <dialog
            ref={panel}
            aria-labelledby="sort-title"
            className="fixed inset-auto m-0 max-h-none max-w-none overflow-auto overscroll-contain rounded-xl bg-midnight/40 text-ink backdrop:bg-midnight/10"
            onClose={() => {
              setOpened(false);
              trigger.current?.focus({ preventScroll: true });
            }}
          >
            <div className="flex min-h-full flex-col justify-end">
              <div className="grid gap-4 rounded-t-xl bg-paper p-4">
                <div className="grid gap-2">
                  <span className="h-1 w-10 justify-self-center rounded-full bg-cloud" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 id="sort-title" className="type-label">정렬 기준</h3>
                    <Button variant="ghost" size="sm" onClick={() => panel.current?.close()}>닫기</Button>
                  </div>
                </div>
                <fieldset className="grid min-w-0 gap-2">
                  <legend className="sr-only">정렬 기준 선택</legend>
                  {(["추천순", "최신순"] as const).map((option) => (
                    <label key={option} className="type-label-sm flex min-h-11 cursor-pointer items-center gap-2 has-checked:text-primary">
                      <input
                        type="radio"
                        name="sort"
                        className="size-5 accent-primary"
                        checked={draft === option}
                        onChange={() => setDraft(option)}
                      />
                      {option}
                    </label>
                  ))}
                </fieldset>
                <Button onClick={() => {
                  setOrder(draft);
                  panel.current?.close();
                }}>적용</Button>
              </div>
            </div>
          </dialog>
        </div>
      </div>
      <p className="type-small text-slate">직접 해보기 · 정렬을 눌러 최신순으로 바꿔 보세요.</p>
    </section>
  );
}
