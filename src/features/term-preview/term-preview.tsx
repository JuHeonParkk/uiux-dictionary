"use client";

import { memo, useEffect, useRef, useState, type ReactElement } from "react";
import type { CategoryId } from "@/data/categories";
import type { TermSlug } from "@/data/terms";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import { Field, Focus, Loading, Messages, Select, Selection } from "./control-scenes";
import { Breadcrumb, Card, LayoutScene, MenuScene, Onboarding } from "./layout-scenes";
import { Disclosure, FindWindow, Message, Panel, Tooltip, WindowScene } from "./panels";
import { watchPreview } from "./viewport";
import styles from "./preview.module.css";

// 첫 화면에 없는 예시 묶음은 해당 SVG가 화면 근처에 올 때 한 번만 불러온다.
const Example = dynamic(() => import("./examples").then((module) => module.Example), {
  loading: () => <rect x="24" y="16" width="248" height="120" rx="8" fill="var(--color-paper)" />,
});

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
  "sidebar": ["목차에서 설치 문서 선택", () => <Example name="sidebar" />],
  "header": ["헤더의 메뉴를 버튼으로 접기", () => <Example name="header" />],
  "footer": ["본문 끝에서 푸터 확인", () => <Example name="footer" />],
  "divider": ["두 설정 묶음 사이에 선 표시", () => <Example name="divider" />],
  "carousel": ["첫 사진에서 두 번째로 넘기기", () => <Example name="carousel" />],
  "dropdown-menu": ["더보기 아래 작업 메뉴 열기", () => <Example name="dropdown-menu" />],
  "stepper": ["주소 입력을 마치고 결제로 이동", () => <Example name="stepper" />],
  "anchor": ["목차에서 설치 문단으로 이동", () => <Example name="anchor" />],
  "hamburger-menu": ["세 줄 버튼으로 탐색 펼치기", () => <Example name="hamburger-menu" />],
  "toggle": ["알림을 끔에서 켬으로 전환", () => <Example name="toggle" />],
  "slider": ["음량을 20에서 80으로 조절", () => <Example name="slider" />],
  "date-picker": ["달력에서 15일을 선택", () => <Example name="date-picker" />],
  "search-field": ["카드로 검색 결과 좁히기", () => <Example name="search-field" />],
  "combobox": ["‘서’로 시작하는 도시 제안", () => <Example name="combobox" />],
  "popover": ["공유 버튼 옆에 옵션 열기", () => <Example name="popover" />],
  "floating-action-button": ["스크롤해도 작성 버튼은 제자리", () => <Example name="floating-action-button" />],
  "lightbox": ["썸네일을 큰 사진으로 열기", () => <Example name="lightbox" />],
  "progress-bar": ["업로드 진행률 25%에서 75%로", () => <Example name="progress-bar" />],
  "badge": ["새 편지가 오면 읽지 않은 수 증가", () => <Example name="badge" />],
  "banner": ["목록 위에 점검 안내 표시", () => <Example name="banner" />],
  "inline-message": ["입력란 아래에 수정 방법 표시", () => <Example name="inline-message" />],
  "affordance": ["잡을 수 있는 항목의 순서 변경", () => <Example name="affordance" />],
  "feedback": ["문서가 저장되면 상태 변경", () => <Example name="feedback" />],
  "microinteraction": ["좋아요 선택과 개수 변화", () => <Example name="microinteraction" />],
  "usability": ["모호한 버튼을 구체적인 말로 변경", () => <Example name="usability" />],
  "whitespace": ["여백으로 두 묶음 구별하기", () => <Example name="whitespace" />],
  "visual-hierarchy": ["결제 금액을 가장 먼저 보이게", () => <Example name="visual-hierarchy" />],
  "typography": ["제목 굵기와 본문 행간 조정", () => <Example name="typography" />],
  "design-tokens": ["한 토큰으로 버튼과 링크 색 변경", () => <Example name="design-tokens" />],
} satisfies Record<TermSlug, [string, () => ReactElement]>;

export const TermPreview = memo(function TermPreview({ slug, category, comparison = false, showCaption = !comparison, defer = false }: {
  slug: TermSlug;
  category?: CategoryId;
  showCaption?: boolean;
  comparison?: boolean;
  defer?: boolean;
}) {
  const [nearby, setNearby] = useState(!defer);
  const stage = useRef<SVGSVGElement>(null);
  const [caption, Scene] = previews[slug];

  useEffect(() => {
    const target = stage.current;
    if (target) return watchPreview(target, setNearby);
  }, [slug]);

  return (
    <figure className="grid min-w-0 justify-items-center gap-2">
      <svg
        ref={stage}
        className={cn(styles.stage, "max-w-[296px]")}
        data-category={category}
        data-comparison={comparison ? "" : undefined}
        viewBox="0 0 296 152"
        aria-hidden="true"
        focusable="false"
        data-tempo={["checkbox", "radio-button", "visible-focus", "tabs"].includes(slug) ? "quick"
          : ["onboarding", "keyboard-navigation", "progressive-disclosure"].includes(slug) ? "slow" : undefined}
        data-notice={slug === "toast" || slug === "snackbar" ? "" : undefined}
      >
        {nearby && (comparison && slug === "dialog" ? <FindWindow /> : <Scene />)}
      </svg>
      <figcaption className={showCaption ? "type-small text-balance text-center text-slate" : "sr-only"}>
        {comparison && slug === "dialog" ? "본문 위에 문서 찾기 창 열기" : caption}
      </figcaption>
    </figure>
  );
});
