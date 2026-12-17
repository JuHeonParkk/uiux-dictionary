import { Action, Box, Label, Lines, SwitchScene, blue, line, pale, paper, muted } from "./parts";
import styles from "./preview.module.css";

type Layout = "grid" | "container" | "breakpoint" | "gutter";

function Grid({ layout, end }: { layout: Layout; end: boolean }) {
  const narrow = end && (layout === "breakpoint" || layout === "container");
  const columns = layout === "container" ? 1 :
    (layout === "grid" && !end) || (layout === "breakpoint" && end) ? 2 : 3;
  const width = narrow ? 160 : 248;
  const gap = layout === "gutter" && end ? 24 : 8;
  const rows = columns === 1 ? 3 : 6 / columns;
  const w = (width - 16 - gap * (columns - 1)) / columns;
  const h = (104 - (rows - 1) * 8) / rows;
  const x = (296 - width) / 2;
  return (
    <>
      <Box x={x} y={16} w={width} h={120} stroke={line} />
      {Array.from({ length: columns * rows }, (_, i) => (
        <Box
          key={i}
          x={x + 8 + (i % columns) * (w + gap)}
          y={24 + Math.floor(i / columns) * (h + 8)}
          w={w} h={h} fill={i === 0 ? blue : pale} r={4}
        />
      ))}
    </>
  );
}

export function LayoutScene({ layout }: { layout: Layout }) {
  return <SwitchScene before={<Grid layout={layout} end={false} />} after={<Grid layout={layout} end />} />;
}

export function Card() {
  return (
    <g className={styles.rise}>
      <Box x={56} y={16} w={184} h={112} stroke={line} />
      <Box x={64} y={24} w={168} h={64} fill={pale} />
      <g className={styles.after}>
        <Box x={64} y={24} w={168} h={64} fill={blue} />
        <path stroke={paper} strokeWidth={3} fill="none" d="m132 48-8 8 8 8m32-16 8 8-8 8m-12-24-8 32" />
      </g>
      <Label x={72} y={112} strong>개발자를 위한 UI</Label>
    </g>
  );
}

const menus = {
  top: ["서비스", "문서", "지원"],
  bottom: ["홈", "검색", "내 정보"],
  tabs: ["전체", "진행 중", "완료"],
  pages: ["1", "2", "3"],
};

type Menu = keyof typeof menus;

function Destination({ menu, active }: { menu: Menu; active: 0 | 1 }) {
  const bottom = menu === "bottom" || menu === "pages";
  const title = {
    top: ["서비스 소개", "사용 설명서"], bottom: ["홈 피드", "검색 결과"],
    tabs: ["전체 작업", "진행 중인 작업"], pages: ["첫 번째 페이지", "두 번째 페이지"],
  }[menu][active];
  return (
    <>
      <g transform={bottom ? "translate(0 72)" : undefined}>
        {menus[menu].map((label, i) => (
          <g key={label}>
            {i === active && <Box x={32 + i * 80} y={24} w={72} h={32} fill={blue} />}
            <Label x={68 + i * 80} y={44} center color={i === active ? paper : muted}>{label}</Label>
          </g>
        ))}
      </g>
      <Label x={40} y={bottom ? 40 : 80} strong>{title}</Label>
      <Lines y={bottom ? 48 : 88} short={active === 1} />
    </>
  );
}

export function MenuScene({ menu }: { menu: Menu }) {
  return (
    <>
      <Box x={24} y={16} w={248} h={120} stroke={line} />
      <SwitchScene before={<Destination menu={menu} active={0} />} after={<Destination menu={menu} active={1} />} />
    </>
  );
}

export function Breadcrumb() {
  return (
    <>
      <Box x={24} y={16} w={248} h={120} stroke={line} />
      <Label x={40} y={48} color={blue}>홈　›　문서</Label>
      <SwitchScene
        before={<><Label x={112} y={48}>›　구성 요소</Label><Label x={40} y={80} strong>구성 요소</Label></>}
        after={<Label x={40} y={80} strong>문서</Label>}
      />
      <Lines y={88} />
    </>
  );
}

export function Onboarding() {
  return (
    <>
      <Box x={24} y={16} w={248} h={120} stroke={line} />
      <Box x={112} y={32} w={32} h={6} fill={blue} />
      <Box x={152} y={32} w={32} h={6} fill={line} />
      <SwitchScene
        before={<Label x={148} y={72} center strong>화면에서 본 모습을 입력해요.</Label>}
        after={<>
          <Box x={152} y={32} w={32} h={6} fill={blue} />
          <Label x={148} y={72} center strong>알맞은 용어를 확인해요.</Label>
        </>}
      />
      <Action x={116} y={88}>다음</Action>
    </>
  );
}
