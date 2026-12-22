"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { TermSlug } from "@/data/terms";
import { cn } from "@/lib/utils";
import styles from "./practice.module.css";

function Overlay({ drawer = false }: { drawer?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [section, setSection] = useState("받은 편지함");
  const [deleted, setDeleted] = useState(false);
  const title = useId();

  return (
    <>
      <p role="status">{drawer ? section : deleted ? "예시 파일을 삭제했어요." : "기획안.pdf"}</p>
      <Button ref={trigger} aria-haspopup={deleted ? undefined : "dialog"} onClick={() => {
        if (deleted) setDeleted(false);
        else dialog.current?.showModal();
      }}>
        {drawer ? "메뉴 열기" : deleted ? "파일 복원" : "파일 삭제"}
      </Button>
      <dialog ref={dialog} aria-labelledby={title} onClose={() => trigger.current?.focus()}
        className={cn(styles.dialog, "fixed max-h-dvh w-80 max-w-[calc(100%-32px)] overflow-auto overscroll-contain bg-paper p-6 text-ink backdrop:bg-midnight/50",
          drawer ? "inset-y-0 left-0 right-auto m-0 h-dvh" : "m-auto rounded-xl")}
        data-drawer={drawer || undefined}>
        <div className="grid gap-6">
          <h3 id={title} className="type-h3">{drawer ? "메일 메뉴" : "기획안.pdf를 삭제할까요?"}</h3>
          <div className="grid gap-2">
            <Button variant="outline" onClick={() => dialog.current?.close()}>{drawer ? "닫기" : "취소"}</Button>
            {drawer ? ["받은 편지함", "보낸 편지함", "임시 보관함"].map((name) => (
              <Button key={name} variant={section === name ? "secondary" : "ghost"}
                aria-pressed={section === name} onClick={() => {
                  setSection(name);
                  dialog.current?.close();
                }}>{name}</Button>
            )) : (
              <Button variant="destructive" onClick={() => {
                setDeleted(true);
                dialog.current?.close();
              }}>삭제</Button>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

function Questions() {
  return (
    <div className="divide-y">
      {[
        ["배송은 언제 시작되나요?", "평일 오후 2시 이전 주문은 당일 출발해요."],
        ["반품은 어떻게 신청하나요?", "주문 내역에서 반품할 상품을 선택하세요."],
      ].map(([question, answer]) => (
        <details key={question} className="group">
          <summary className="type-label flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 text-left after:text-primary after:content-['＋'] group-open:after:content-['−']">
            {question}
          </summary>
          <p className="pb-4 text-slate">{answer}</p>
        </details>
      ))}
    </div>
  );
}

const tabs = [
  ["상품 설명", "스틸 텀블러 · 350mL"],
  ["리뷰", "“한 손에 들어오고 가벼워요.”"],
];

function ProductTabs() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  return (
    <>
      <div role="tablist" aria-label="상품 정보" className="flex gap-2 border-b">
        {tabs.map(([name], index) => (
          <button key={name} type="button" role="tab" aria-selected={index === selected}
            className="type-label min-h-12 flex-1 border-b-2 border-transparent aria-selected:border-primary aria-selected:text-primary"
            id={id + "-tab-" + index} aria-controls={id + "-panel-" + index}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              const next = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length,
                Home: 0, End: tabs.length - 1 }[event.key];
              if (next === undefined) return;
              event.preventDefault();
              setSelected(next);
              document.getElementById(id + "-tab-" + next)?.focus();
            }}>{name}</button>
        ))}
      </div>
      {tabs.map(([name, text], index) => (
        <div key={name} role="tabpanel" id={id + "-panel-" + index} aria-labelledby={id + "-tab-" + index}
          hidden={selected !== index} tabIndex={0} className="py-2">{text}</div>
      ))}
    </>
  );
}

function Notice({ undo = false }: { undo?: boolean }) {
  const [sequence, setSequence] = useState(0);
  const [deleted, setDeleted] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!sequence || undo) return;
    const timer = setTimeout(() => setSequence(0), 2400);
    return () => clearTimeout(timer);
  }, [sequence, undo]);

  function restore() {
    setDeleted(false);
    setSequence(0);
    trigger.current?.focus();
  }
  return (
    <>
      {undo ? <p>{deleted ? "보관함이 비어 있어요." : "기획안.pdf"}</p> : (
        <label className="grid min-w-0 gap-2">메모
          <input className="min-h-12 min-w-0 rounded-md border border-input px-2" defaultValue="화면 설계" />
        </label>
      )}
      <Button ref={trigger} onClick={() => {
        if (deleted) return restore();
        setDeleted(undo);
        setSequence((value) => value + 1);
      }}>{undo ? deleted ? "파일 복원" : "파일 삭제" : "예시 저장"}</Button>
      <div className="grid min-h-16 items-end">
        <div role="status" aria-atomic="true">
          {sequence > 0 && (
            <div key={sequence} className={cn(styles.notice, "flex flex-wrap items-center justify-between gap-2 rounded-md bg-midnight p-2 text-on-midnight")}>
              <span className="px-2 py-2">{undo ? "삭제했어요." : "저장했어요."}</span>
              {undo && <Button size="sm" variant="secondary" onClick={restore}>실행 취소</Button>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Choices({ multiple = false }: { multiple?: boolean }) {
  const name = useId();
  return (
    <fieldset className="grid min-w-0 gap-2">
      <legend className="type-label">{multiple ? "알림 수신 방법" : "배송 방식"}</legend>
      {(multiple ? ["이메일", "문자"] : ["일반 배송", "빠른 배송"]).map((label, index) => (
        <label key={label} className="flex min-h-11 cursor-pointer items-center gap-2 has-checked:text-primary">
          <input type={multiple ? "checkbox" : "radio"} name={name} defaultChecked={index === 0}
            className="size-5 accent-primary" value={label} />
          {label}
        </label>
      ))}
    </fieldset>
  );
}

function Country() {
  return (
    <label className="grid min-w-0 gap-2">배송 국가
      <select className="min-h-12 min-w-0 rounded-md border border-input bg-paper px-2">
        {["대한민국", "일본", "싱가포르"].map((name) => <option key={name}>{name}</option>)}
      </select>
    </label>
  );
}

const examples = {
  modal: () => <Overlay />,
  drawer: () => <Overlay drawer />,
  accordion: Questions,
  tabs: ProductTabs,
  toast: () => <Notice />,
  snackbar: () => <Notice undo />,
  checkbox: () => <Choices multiple />,
  "radio-button": () => <Choices />,
  select: Country,
} satisfies Partial<Record<TermSlug, () => React.ReactElement>>;

export type PracticeSlug = keyof typeof examples;

export function Practice({ slug, hint }: { slug: PracticeSlug; hint: string }) {
  const Demo = examples[slug];
  return (
    <section className="grid min-w-0 gap-2" aria-label="직접 해보기">
      <div className="grid gap-4 rounded-xl bg-selected p-4 md:p-6">
        <h2 className="type-h3">직접 해보기</h2>
        <div className="grid min-w-0 gap-2 rounded-lg bg-paper p-4">
          <Demo key={slug} />
        </div>
      </div>
      <p className="type-small text-slate">{hint}</p>
    </section>
  );
}
