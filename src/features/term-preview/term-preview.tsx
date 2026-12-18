"use client";

import { memo, useEffect, useRef, useState, type ReactElement } from "react";
import type { TermSlug } from "@/data/terms";
import { cn } from "@/lib/utils";
import { Field, Focus, Loading, Messages, Select, Selection } from "./control-scenes";
import { Breadcrumb, Card, LayoutScene, MenuScene, Onboarding } from "./layout-scenes";
import { Disclosure, FindWindow, Message, Panel, Tooltip, WindowScene } from "./panels";
import styles from "./preview.module.css";

const previews = {
  "bottom-sheet": ["아래에서 정렬 패널 열기", () => <Panel />],
  drawer: ["왼쪽에서 메뉴 열기", () => <Panel drawer />],
  accordion: ["질문 아래에 답변 펼치기", () => <Disclosure />],
  grid: ["카드 6개를 두 열에서 세 열로", () => <LayoutScene layout="grid" />],
  container: ["본문 폭을 제한해 양쪽에 여백 만들기", () => <LayoutScene layout="container" />],
  breakpoint: ["화면이 좁아지면 열 수 줄이기", () => <LayoutScene layout="breakpoint" />],
  gutter: ["열 사이 간격 넓히기", () => <LayoutScene layout="gutter" />],
  card: ["카드를 띄워 이미지 강조하기", () => <Card />],
  "global-navigation": ["상위 메뉴를 바꿔 문서 보기", () => <MenuScene menu="top" />],
  tabs: ["다른 탭에서 진행 중인 작업만 보기", () => <MenuScene menu="tabs" />],
  breadcrumb: ["구성 요소에서 상위 문서로 이동", () => <Breadcrumb />],
  pagination: ["다음 페이지의 목록 보기", () => <MenuScene menu="pages" />],
  "bottom-navigation": ["하단 메뉴에서 검색 화면으로 이동", () => <MenuScene menu="bottom" />],
  "text-field": ["입력한 글자 뒤로 커서 이동", () => <Field kind="input" />],
  placeholder: ["입력할 때 안내 문구 숨기기", () => <Field kind="placeholder" />],
  checkbox: ["이메일과 앱 알림 함께 선택", () => <Selection multiple />],
  "radio-button": ["추천순을 해제하고 최신순 선택", () => <Selection />],
  select: ["정렬 선택지 펼치기", () => <Select />],
  modal: ["확인 창이 열리면 배경 조작 차단", () => <WindowScene modal />],
  dialog: ["저장 여부를 묻는 창 열기", () => <WindowScene />],
  tooltip: ["버튼 위에 설명 띄우기", () => <Tooltip />],
  toast: ["저장 알림이 잠깐 나타났다 사라지기", () => <Message />],
  snackbar: ["삭제 후 실행 취소 안내 표시", () => <Message undo />],
  "loading-spinner": ["처리 중 시계 방향으로 회전", () => <Loading />],
  skeleton: ["자리 표시를 실제 내용으로 교체", () => <Messages />],
  "empty-state": ["목록이 비면 전체 보기 안내", () => <Messages empty />],
  "error-state": ["입력 오류와 수정 방법 표시", () => <Field kind="error" />],
  onboarding: ["두 번째 단계로 안내 전환", () => <Onboarding />],
  "visible-focus": ["현재 버튼에 포커스 테두리 표시", () => <Focus />],
  "keyboard-navigation": ["Tab 키로 다음 버튼에 포커스 이동", () => <Focus move />],
  "progressive-disclosure": ["알림 설정에서 추가 옵션 공개", () => <Disclosure advanced />],
} satisfies Record<TermSlug, [string, () => ReactElement]>;

export const TermPreview = memo(function TermPreview({ slug, className, comparison = false, defer = false }: {
  slug: TermSlug;
  className?: string;
  comparison?: boolean;
  defer?: boolean;
}) {
  const [seen, setSeen] = useState(false);
  const stage = useRef<SVGSVGElement>(null);
  const [caption, Scene] = previews[slug];

  useEffect(() => {
    const target = stage.current;
    if (!target) return;
    if (!("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setSeen(true));
      return () => cancelAnimationFrame(frame);
    }
    let visible = false;
    function sync() {
      target?.toggleAttribute("data-active", visible && !document.hidden);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && defer) setSeen(true);
      sync();
    });
    observer.observe(target);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      target.removeAttribute("data-active");
    };
  }, [slug, defer]);

  return (
    <figure className={cn("grid min-w-0 justify-items-center gap-2", className)}>
      <svg
        ref={stage}
        className={cn(styles.stage, "max-w-[296px]")}
        data-comparison={comparison ? "" : undefined}
        viewBox="0 0 296 152"
        aria-hidden="true"
        focusable="false"
        data-notice={slug === "toast" || slug === "snackbar" ? "" : undefined}
      >
        {(!defer || seen) && (comparison && slug === "dialog" ? <FindWindow /> : <Scene />)}
      </svg>
      <figcaption className={comparison ? "sr-only" : "type-small text-center text-slate"}>
        {comparison && slug === "dialog" ? "본문 위에 문서 찾기 창 열기" : caption}
      </figcaption>
    </figure>
  );
});
