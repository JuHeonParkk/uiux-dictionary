import { Action, Box, Label, Lines, SwitchScene, blue, line, paper, muted, red } from "./parts";
import styles from "./preview.module.css";

export function Selection({ multiple = false }) {
  return (
    <>
      <Box x={48} y={24} w={200} h={104} />
      {[0, 1].map((i) => (
        <g key={i} transform={"translate(0 " + i * 40 + ")"}>
          <Box x={72} y={44} w={20} h={20} r={multiple ? 4 : 10} stroke={muted} />
          <g className={i === 1 ? styles.after : multiple ? undefined : styles.before}>
            <Box x={72} y={44} w={20} h={20} r={multiple ? 4 : 10} fill={blue} />
            {multiple
              ? <path d="m76 54 4 4 8-8" stroke={paper} strokeWidth={2} fill="none" />
              : <circle cx={82} cy={54} r={5} fill={paper} />}
          </g>
          <Label x={104} y={58}>{(multiple ? ["이메일 알림", "앱 알림"] : ["추천순", "최신순"])[i]}</Label>
        </g>
      ))}
    </>
  );
}

export function Select() {
  return (
    <>
      <Box x={56} y={16} w={184} h={40} stroke={blue} />
      <Label x={72} y={40}>추천순</Label>
      <path d="m208 34 6 6 6-6" stroke={blue} strokeWidth={2} fill="none" />
      <g className={styles.popup}>
        <Box x={56} y={64} w={184} h={72} stroke={line} />
        <Label x={72} y={88} color={blue}>추천순</Label>
        <Label x={72} y={120}>최신순</Label>
      </g>
    </>
  );
}

export function Field({ kind }: { kind: "placeholder" | "input" | "error" }) {
  const error = kind === "error";
  return (
    <>
      <Label x={40} y={44} strong>{error ? "이메일" : kind === "input" ? "프로젝트 이름" : "검색어"}</Label>
      <Box x={40} y={56} w={216} h={40} stroke={error ? muted : blue} />
      {error ? (
        <>
          <Label x={56} y={80}>hello@</Label>
          <g className={styles.after}>
            <Box x={40} y={56} w={216} h={40} stroke={red} fill="none" />
            <Label x={40} y={120} color={red}>이메일 주소를 확인해 주세요.</Label>
          </g>
        </>
      ) : (
        <>
          {kind === "placeholder" && (
            <g className={styles.before}><Label x={56} y={80} color={muted}>이름이나 생김새</Label></g>
          )}
          <g className={styles.after}><Label x={56} y={80}>UIlingo</Label></g>
          <g className={styles.caret}><path d="M100 66v20" stroke={blue} strokeWidth={2} /></g>
        </>
      )}
    </>
  );
}

export function Focus({ move = false }) {
  return (
    <>
      <Box x={40} y={32} w={216} h={88} />
      <Action x={72} y={62} secondary>이전</Action>
      <Action x={160} y={62}>다음</Action>
      <g className={move ? styles.shift : styles.after} strokeWidth={2}>
        <Box x={156} y={58} w={72} h={36} fill="none" stroke={blue} />
      </g>
    </>
  );
}

export function Loading() {
  return (
    <>
      <circle cx={148} cy={60} r={24} fill="none" stroke={paper} strokeWidth={6} />
      <path d="M148 36a24 24 0 0 1 24 24" className={styles.spin} stroke={blue}
        strokeWidth={6} strokeLinecap="round" fill="none" />
      <Label x={148} y={116} center>불러오는 중…</Label>
    </>
  );
}

export function Messages({ empty = false }) {
  return (
    <>
      <Box x={24} y={16} w={248} h={120} />
      <SwitchScene
        before={<><Lines y={40} /><Lines y={80} short /></>}
        after={empty ? (
          <>
            <Label x={148} y={64} center strong>일치하는 용어가 없어요</Label>
            <Action x={100} y={80} w={96}>전체 보기</Action>
          </>
        ) : (
          <>
            <circle cx={64} cy={56} r={16} fill={blue} />
            <Label x={96} y={60} strong>내 프로필</Label>
            <circle cx={64} cy={96} r={16} fill="var(--color-mint)" />
            <Label x={96} y={100} strong>알림 설정</Label>
          </>
        )}
      />
    </>
  );
}
