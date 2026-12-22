import type { TermSlug } from "./terms";

type ComparisonCase = {
  question: string;
  scene: string;
  slug: TermSlug;
};

type Comparison = {
  pair: string;
  summary: string;
  examplePrompt: string;
  cases: readonly [ComparisonCase, ComparisonCase];
};

export const comparisons = [
  {
    pair: "modal-dialog",
    summary: "한 창이 모달이면서 다이얼로그일 수 있어요.\n모달은 배경 조작을 막는 방식이고, 다이얼로그는 대화나 안내에 쓰는 창이에요.",
    cases: [
      {
        slug: "modal",
        question: "배경을 조작할 수 없나요?",
        scene: "삭제를 확인하거나 취소하기 전까지 원래 화면을 조작할 수 없다면 모달 방식이에요.",
      },
      {
        slug: "dialog",
        question: "별도 창에서 응답을 받나요?",
        scene: "문서 찾기 창을 열어 둔 채 본문을 편집할 수 있다면 비모달 다이얼로그예요.",
      },
    ],
    examplePrompt: "삭제를 누르면 확인 다이얼로그를 열고, 취소하거나 삭제할 때까지 뒤쪽 목록을 조작할 수 없도록 모달로 만들어 줘.",
  },
  {
    pair: "bottom-sheet-drawer",
    summary: "열리는 위치와 역할을 함께 보세요.\n바텀 시트는 아래에서 열려요. 드로어는 아래를 포함해 여러 방향에서 열릴 수 있어요.",
    cases: [
      {
        slug: "bottom-sheet",
        question: "아래에서 올라오나요?",
        scene: "목록을 보면서 정렬이나 공유 방식을 고르는 짧은 작업에 잘 맞아요.",
      },
      {
        slug: "drawer",
        question: "화면 가장자리에서 열리나요?",
        scene: "옆에서 열리는 탐색 메뉴가 대표적이에요. 라이브러리에 따라 하단에서도 열려요.",
      },
    ],
    examplePrompt: "정렬 옵션은 아래쪽 바텀 시트에, 전체 메뉴는 왼쪽에서 열리는 드로어에 넣어 줘.",
  },
  {
    pair: "toast-snackbar",
    summary: "저장 결과만 알릴까요, 실행 취소도 제공할까요?\nUIlingo에서는 짧은 결과 안내를 토스트, 실행 취소 같은 행동을 덧붙일 수 있는 알림을 스낵바로 구분해요. 두 이름을 함께 쓰는 라이브러리도 있어요.",
    cases: [
      {
        slug: "toast",
        question: "결과만 알려도 되나요?",
        scene: "프로필을 저장하면 완료 메시지가 잠깐 보였다가 사라져요. 그동안 다른 항목을 계속 편집할 수 있어요.",
      },
      {
        slug: "snackbar",
        question: "방금 한 일을 되돌릴 수 있나요?",
        scene: "파일을 삭제하면 하단에 삭제 결과와 실행 취소 버튼이 함께 나타나요. 버튼을 누르면 파일이 복원돼요.",
      },
    ],
    examplePrompt: "프로필을 저장하면 토스트로 완료를 알려 줘. 파일을 삭제하면 스낵바에 실행 취소 버튼을 넣고, 누르면 파일을 복원해 줘.",
  },
  {
    pair: "checkbox-radio-button",
    summary: "두 번째 선택이 첫 번째 선택을 취소하나요?\n각 항목을 따로 선택하거나 해제할 때는 체크박스가 알맞아요. 여러 항목 중 하나만 선택할 때는 라디오 버튼을 한 그룹으로 묶어요.",
    cases: [
      {
        slug: "checkbox",
        question: "여러 개를 함께 선택하나요?",
        scene: "이메일 알림을 선택한 뒤 앱 알림을 눌러도 이메일 알림의 체크 표시가 남아요. 두 알림을 모두 끌 수도 있어요.",
      },
      {
        slug: "radio-button",
        question: "하나만 선택해야 하나요?",
        scene: "정렬 기준을 추천순에서 최신순으로 바꾸면 추천순의 선택 표시가 사라져요.",
      },
    ],
    examplePrompt: "알림 설정에는 이메일과 앱 알림을 각각 켜고 끌 수 있는 체크박스를 넣어 줘. 정렬 기준은 추천순과 최신순 중 하나만 고르는 라디오 버튼으로 만들어 줘.",
  },
  {
    pair: "tabs-accordion",
    summary: "내용이 바뀌는 위치를 살펴보세요.\n탭은 선택한 항목의 내용을 같은 자리에 보여 줘요. 아코디언은 누른 제목 바로 아래에서 내용을 펼쳐요.",
    cases: [
      {
        slug: "tabs",
        question: "같은 자리에 다른 내용을 보여 주나요?",
        scene: "작업 목록에서 ‘진행 중’을 선택하면 탭 아래의 전체 목록이 진행 중인 작업으로 바뀌어요.",
      },
      {
        slug: "accordion",
        question: "제목 아래에서 내용을 펼치나요?",
        scene: "배송 질문을 누르면 그 아래에 답변이 펼쳐져요. 같은 질문을 한 번 더 누르면 답변이 접혀요.",
      },
    ],
    examplePrompt: "작업 목록은 전체, 진행 중, 완료 탭으로 전환해 줘. 자주 묻는 질문은 제목을 누르면 바로 아래에 답변이 펼쳐지는 아코디언으로 만들어 줘.",
  },
  {
    pair: "tooltip-popover",
    summary: "설명을 읽은 뒤 그 안에서 할 일이 있나요?\n툴팁은 짧은 설명을 보충해요. 팝오버에는 버튼이나 선택 항목처럼 직접 조작할 수 있는 요소도 담을 수 있어요.",
    cases: [
      {
        slug: "tooltip",
        question: "버튼의 뜻을 알려 주나요?",
        scene: "저장 버튼에 포인터를 올리거나 키보드 포커스를 두면 ‘변경 사항 저장’이라는 설명이 떠요.",
      },
      {
        slug: "popover",
        question: "추가 동작을 선택할 수 있나요?",
        scene: "공유 버튼을 누르면 옆에 작은 패널이 열려요. 공개 범위를 바꾸거나 링크를 복사할 수 있어요.",
      },
    ],
    examplePrompt: "저장 버튼에 포인터를 올리거나 키보드 포커스를 두면 툴팁을 보여 줘. 공유 버튼을 누르면 공개 범위와 링크 복사 버튼이 있는 팝오버를 열어 줘.",
  },
  {
    pair: "select-dropdown-menu",
    summary: "선택한 값이 남나요, 명령이 실행되나요?\n셀렉트는 정해진 후보 중에서 값을 고르는 입력 요소예요. 드롭다운 메뉴는 작업이나 이동 경로를 펼쳐 보여 줘요.",
    cases: [
      {
        slug: "select",
        question: "현재 값을 확인해야 하나요?",
        scene: "정렬 목록에서 최신순을 고르면 목록이 닫히고 선택한 값이 필드에 남아요.",
      },
      {
        slug: "dropdown-menu",
        question: "작업을 바로 시작하나요?",
        scene: "파일 옆의 더보기를 누르면 이름 변경과 복제가 나타나요. 복제를 고르면 파일 사본이 생겨요.",
      },
    ],
    examplePrompt: "정렬 기준은 선택한 값이 계속 보이는 셀렉트로 만들어 줘. 파일마다 더보기 버튼을 두고 드롭다운 메뉴에 이름 변경과 복제 명령을 넣어 줘.",
  },
  {
    pair: "loading-spinner-skeleton",
    summary: "기다리는 동안 무엇을 보여 줄까요?\n로딩 스피너는 작업이 진행 중임을 알려 줘요. 스켈레톤은 곧 나타날 콘텐츠의 위치와 크기를 미리 보여 줘요.",
    cases: [
      {
        slug: "loading-spinner",
        question: "처리 중이라는 안내가 필요한가요?",
        scene: "요청을 보낸 뒤 회전 표시와 함께 ‘불러오는 중…’을 보여 줘요. 응답이 오면 표시를 멈춰요.",
      },
      {
        slug: "skeleton",
        question: "들어올 내용의 배치를 알고 있나요?",
        scene: "프로필 사진과 이름이 들어갈 자리에 도형을 먼저 보여 줘요. 정보가 도착하면 같은 자리에 실제 내용을 채워요.",
      },
    ],
    examplePrompt: "프로필을 불러올 때는 사진과 이름 자리에 스켈레톤을 표시해 줘. 저장 중에는 버튼에 로딩 스피너를 넣고, 성공하거나 실패하면 대기 표시를 지워 줘.",
  },
] as const satisfies readonly Comparison[];

export function comparisonFor(slug: TermSlug) {
  return comparisons.find(({ cases }) => cases.some((item) => item.slug === slug));
}

export function pairLabel(names: readonly string[]) {
  const last = names[0].charCodeAt(names[0].length - 1);
  const hasFinal = last >= 0xac00 && last <= 0xd7a3 && (last - 0xac00) % 28 !== 0;
  return names.join(hasFinal ? "과 " : "와 ");
}
