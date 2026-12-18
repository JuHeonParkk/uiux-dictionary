import { Action, Box, Label, Lines, SwitchScene, blue, ink, line, muted, pale, paper } from "./parts";
import styles from "./preview.module.css";

function Backdrop() {
  return <Box x={24} y={16} w={248} h={120} r={12} fill={ink} />;
}

export function Panel({ drawer = false }) {
  return (
    <>
      <Box x={24} y={16} w={248} h={120} r={12} stroke={line} />
      <Label x={40} y={46} strong>{drawer ? "작업 공간" : "상품 목록"}</Label>
      <Action x={192} y={24}>{drawer ? "메뉴" : "정렬"}</Action>
      <Lines y={64} />
      <Lines y={104} />
      <g opacity={0.36}><g className={styles.after}><Backdrop /></g></g>
      <svg x={24} y={16} width={248} height={120}>
        {drawer ? (
          <g className={styles.drawer}>
            <Box x={0} y={0} w={144} h={120} r={12} />
            <Label x={16} y={24} strong>내 메뉴</Label>
            <Box x={8} y={32} w={128} h={24} fill={pale} />
            <Label x={16} y={48} color={blue}>프로젝트</Label>
            <Label x={16} y={76}>내 파일</Label>
            <Label x={16} y={104}>설정</Label>
          </g>
        ) : (
          <g className={styles.sheet}>
            <Box x={0} y={32} w={248} h={88} r={12} />
            <Box x={108} y={40} w={32} h={4} fill={line} />
            <Label x={16} y={64} strong>정렬 기준</Label>
            <Label x={16} y={96} color={blue}>◉  추천순</Label>
            <Label x={88} y={96}>○  최신순</Label>
            <Action x={168} y={76}>적용</Action>
          </g>
        )}
      </svg>
    </>
  );
}

export function Disclosure({ advanced = false }) {
  return (
    <g className={styles.lift}>
      <Box x={40} y={32} w={216} h={40} stroke={line} />
      <Label x={56} y={56} strong>{advanced ? "알림 설정" : "배송은 언제 되나요?"}</Label>
      <SwitchScene
        before={<Label x={224} y={56} color={blue} strong>＋</Label>}
        after={<Label x={224} y={56} color={blue} strong>−</Label>}
      />
      <g className={styles.after}>
        <Label x={56} y={94} color={muted}>
          {advanced ? "방해 금지 시간 설정     22시" : "영업일 기준 이틀 걸려요."}
        </Label>
      </g>
      <g className={styles.down}>
        <Box x={40} y={112} w={216} h={32} stroke={line} />
        <Label x={56} y={132}>{advanced ? "이메일 설정" : "반품할 수 있나요?"}</Label>
      </g>
    </g>
  );
}

export function WindowScene({ modal = false }) {
  return (
    <>
      <Box x={24} y={16} w={248} h={120} r={12} stroke={line} />
      <Label x={40} y={46} strong>{modal ? "보관된 파일" : "편집한 문서"}</Label>
      <Action x={192} y={24}>{modal ? "삭제" : "닫기"}</Action>
      <Lines y={72} />
      {modal && <g opacity={0.44}><g className={styles.after}><Backdrop /></g></g>}
      <g className={styles.popup}>
        <Box x={56} y={44} w={184} h={84} stroke={line} />
        <Label x={148} y={72} center strong>{modal ? "파일을 삭제할까요?" : "저장할까요?"}</Label>
        <Action x={80} y={88} secondary>취소</Action>
        <Action x={152} y={88}>{modal ? "삭제" : "저장"}</Action>
      </g>
    </>
  );
}

export function Message({ undo = false }) {
  return (
    <>
      <Box x={24} y={16} w={248} h={120} r={12} stroke={line} />
      <Label x={40} y={46} strong>{undo ? "보관된 파일" : "프로필 수정"}</Label>
      <Action x={192} y={24}>{undo ? "삭제" : "저장"}</Action>
      <Lines y={64} />
      <g className={styles.popup}>
        <Box x={undo ? 32 : 72} y={88} w={undo ? 232 : 152} h={40} fill={ink} />
        {undo ? (
          <>
            <Label x={48} y={112} color={paper}>파일을 삭제했어요.</Label>
            <Label x={200} y={112} color="var(--color-mint)">실행 취소</Label>
          </>
        ) : <Label x={148} y={112} center color={paper}>저장했어요.</Label>}
      </g>
    </>
  );
}

export function FindWindow() {
  return (
    <>
      <Box x={8} y={4} w={280} h={144} stroke={line} />
      {[24, 40, 56].map((x) => <circle key={x} cx={x} cy={20} r={4} fill={line} />)}
      {[52, 76, 100].map((y) => <Box key={y} x={24} y={y} w={232} h={8} fill={line} />)}
      <g className={styles.popup}>
        <Box x={128} y={44} w={144} h={88} stroke={blue} />
        <Label x={144} y={76} strong>문서에서 찾기</Label>
        <Box x={144} y={92} w={112} h={24} stroke={muted} fill={pale} r={4} />
      </g>
    </>
  );
}

export function Tooltip() {
  return (
    <>
      <Action x={116} y={88}>저장</Action>
      <g className={styles.popup}>
        <Box x={88} y={32} w={120} h={40} fill={ink} />
        <path d="M140 71h16l-8 9Z" fill={ink} />
        <Label x={148} y={56} color={paper} center>변경 사항 저장</Label>
      </g>
    </>
  );
}
