import { Action, Box, Label, SwitchScene, blue, ink, line, muted, pale, paper, red } from "./parts";
import { additionalStyles as styles } from "./parts";

type Scene = "flexbox" | "gap" | "padding" | "margin" | "aspect-ratio"
  | "sticky" | "z-index" | "overflow" | "object-fit" | "line-height"
  | "letter-spacing" | "text-overflow" | "font-weight" | "border-radius" | "box-shadow"
  | "transition" | "animation" | "transform" | "hover" | "active"
  | "reduced-motion" | "color-scheme" | "button" | "link" | "spinbutton"
  | "toolbar" | "menu-button" | "listbox" | "tree-view" | "alert"
  | "meter" | "context-menu" | "file-upload" | "textarea" | "optgroup"
  | "label" | "required" | "disabled" | "readonly" | "live-region";

function Sample({ name, on }: { name: Scene; on: boolean }) {
  switch (name) {
    case "flexbox":
      return <><Action x={on ? 60 : 106} y={on ? 62 : 36} w={80} secondary>취소</Action>
        <Action x={on ? 148 : 106} y={on ? 62 : 80} w={80}>저장</Action></>;
    case "gap":
      return <>{[0, 1, 2].map((i) => <Box key={i} x={48 + i * (on ? 72 : 56)} y={48} w={56} h={56} fill={i === 1 ? blue : pale} stroke={blue} />)}</>;
    case "padding":
      return <><Box x={on ? 90 : 122} y={on ? 46 : 62} w={on ? 116 : 52} h={on ? 60 : 28} fill={blue} />
        <Label x={148} y={80} color={paper} center>확인</Label></>;
    case "margin":
      return <><Box x={66} y={40} w={2} h={72} fill={muted} />
        <Action x={on ? 100 : 68} y={62}>추가</Action>
        {on && <path d="M68 96h32" stroke={blue} strokeWidth={2} strokeDasharray="4 2" />}</>;
    case "aspect-ratio":
      return <><Box x={100} y={on ? 28 : 49} w={96} h={on ? 96 : 54} fill={pale} stroke={blue} />
        <Label x={148} y={80} color={blue} center strong>{on ? "1 : 1" : "16 : 9"}</Label></>;
    case "sticky":
      return <><Box x={56} y={26} w={184} h={100} stroke={line} />
        <Label x={76} y={48} strong>오늘</Label>
        <path d="M56 58h184" stroke={line} />
        <Label x={76} y={82}>{on ? "14시 · 자료 정리" : "10시 · 미팅"}</Label>
        <Label x={76} y={108}>{on ? "16시 · 디자인 검토" : "14시 · 자료 정리"}</Label>
        <Box x={228} y={on ? 92 : 64} w={4} h={24} fill={blue} /></>;
    case "z-index": {
      const back = <Box x={68} y={30} w={116} h={68} fill={blue} />;
      const front = <Box x={112} y={54} w={116} h={68} fill={pale} stroke={muted} />;
      return on ? <>{front}{back}</> : <>{back}{front}</>;
    }
    case "overflow":
      return <><Box x={68} y={28} w={160} h={80} stroke={blue} />
        {["첫 번째", "두 번째", "세 번째"].map((label, i) =>
          (!on || i < 2) && <Label key={label} x={84} y={52 + i * 32}>{label}</Label>)}
        {on && <Box x={216} y={36} w={4} h={32} fill={blue} />}</>;
    case "object-fit":
      return <svg x={88} y={28} width={120} height={96} viewBox="0 0 180 80"
        preserveAspectRatio={on ? "xMidYMid slice" : "xMidYMid meet"} style={{ backgroundColor: line }}>
        <rect width="180" height="80" fill={pale} />
        <circle cx={108} cy={22} r={12} fill={blue} />
        <path d="M0 80L60 20L120 80L150 50L180 80Z" fill={muted} />
      </svg>;
    case "line-height":
      return <>{["읽기 편한 본문은", "다음 줄을 찾기", "쉬워요."].map((s, i) =>
        <Label x={88} y={52 + i * (on ? 28 : 14)} key={s}>{s}</Label>)}</>;
    case "letter-spacing":
      return <text x="148" y="82" textAnchor="middle" fill={ink} fontSize={16} letterSpacing={on ? 5 : 0}>DESIGN</text>;
    case "text-overflow":
      return <><Box x={64} y={on ? 56 : 46} w={168} h={on ? 40 : 60} stroke={line} />
        <Label x={76} y={on ? 80 : 68}>{on ? "새 프로젝트 사용자 조사…" : "새 프로젝트 사용자 조사"}</Label>
        {!on && <Label x={76} y={88}>최종 결과 보고서.pdf</Label>}</>;
    case "font-weight":
      return <text x="148" y="82" textAnchor="middle" fill={ink} fontSize={18} fontWeight={on ? 800 : 400}>합계 24,000원</text>;
    case "border-radius":
      return <Box x={84} y={36} w={128} h={80} r={on ? 24 : 0} fill={pale} stroke={blue} />;
    case "box-shadow":
      return <g style={{ filter: on ? "drop-shadow(0 6px 5px #091f4840)" : undefined }}>
        <Box x={82} y={40} w={132} h={72} stroke={line} />
        <Label x={98} y={68} strong>프로필</Label><Label x={98} y={92}>설정</Label></g>;
    case "transition":
      return <Action x={104} y={62} w={88} secondary={!on}>저장</Action>;
    case "animation":
      return <>{[0, 1, 2].map((i) =>
        <circle key={i} className={styles.dot} style={{ animationDelay: i * 0.18 + "s" }} cx={120 + i * 28} cy={76} r={7} fill={blue} />)}</>;
    case "transform":
      return <g transform={on ? "rotate(-8 148 76) translate(-8 -4) scale(1.05)" : undefined}>
        <Box x={92} y={36} w={112} h={80} fill={pale} stroke={blue} />
        <Label x={148} y={80} center color={blue} strong>내 앨범</Label></g>;
    case "hover":
    case "active":
      return <><Action x={100} y={name === "active" && on ? 66 : 62} w={96} secondary={name === "hover" && !on}>전송</Action>
        <path d="M0 0v20l6-6 5 10 4-2-5-10h9Z" fill={ink} stroke={paper}
          transform={on ? "translate(174 82)" : "translate(210 98)"} /></>;
    case "reduced-motion":
      return <>{!on && <circle cx={100} cy={76} r={10} fill="none" stroke={blue} strokeWidth={4}
        strokeDasharray="47 16" className={styles.spinner} />}
        <Label x={on ? 148 : 160} y={80} center strong>처리 중</Label></>;
    case "color-scheme":
      return <><Box x={48} y={26} w={200} h={100} fill={on ? "#11234b" : "#fff"} stroke={line} />
        <Label x={68} y={58} color={on ? "#fff" : "#14213d"} strong>오늘의 기록</Label>
        <Box x={68} y={76} w={152} h={8} fill={on ? "#a9bbff" : "#53627e"} />
        <Box x={68} y={92} w={96} h={8} fill={on ? "#a9bbff" : "#53627e"} /></>;
    case "button":
      return <><Box x={68} y={36} w={160} h={8} fill={line} /><Box x={68} y={52} w={88} h={8} fill={line} />
        <Action x={124} y={84} w={104} secondary={on}>{on ? "저장 완료" : "저장"}</Action></>;
    case "link":
      return on ? <><Label x={68} y={56} strong>도움말</Label>
        <Box x={68} y={72} w={160} h={8} fill={line} /><Box x={68} y={88} w={112} h={8} fill={line} /></> :
        <><Label x={68} y={56} strong>설정</Label><Label x={68} y={88} color={blue}>도움말 보기 →</Label>
          <path d="M68 92h76" stroke={blue} /></>;
    case "spinbutton":
      return <><Action x={64} y={62} w={44} secondary>−</Action><Label x={148} y={80} strong center>{on ? "2" : "1"}</Label>
        <Action x={188} y={62} w={44} secondary={!on}>+</Action></>;
    case "toolbar":
      return <><Action x={68} y={36} w={48} secondary={!on}>굵게</Action>
        <Action x={124} y={36} w={48} secondary>밑줄</Action><Action x={180} y={36} w={48} secondary>정렬</Action>
        <Label x={68} y={100} strong={on}>편집 중인 문장</Label></>;
    case "menu-button":
    case "context-menu":
      return <><Label x={48} y={48} strong>문서.pdf</Label>
        {name === "menu-button" ? <Action x={196} y={28} w={48} secondary>•••</Action> :
          <path d="M120 48v18l6-6h10Z" fill={ink} />}
        {on && <g transform={name === "context-menu" ? "translate(-32 0)" : undefined}>
          <Box x={148} y={60} w={96} h={68} stroke={line} />
          <Label x={164} y={86}>{name === "menu-button" ? "이름 변경" : "복사"}</Label>
          <Label x={164} y={112}>이동</Label></g>}</>;
    case "listbox":
      return <><Box x={72} y={24} w={152} h={104} stroke={line} />
        <Box x={80} y={on ? 60 : 28} w={136} h={32} fill={pale} />
        {["서울", "부산", "제주"].map((city, i) => <Label key={city} x={96} y={48 + i * 32}
          color={i === Number(on) ? blue : ink}>{city}{i === Number(on) && "   ✓"}</Label>)}</>;
    case "tree-view":
      return <><Label x={72} y={48} strong>{on ? "▾ 프로젝트" : "▸ 프로젝트"}</Label>
        {on && <><path d="M80 60v44h16m-16-24h16" fill="none" stroke={muted} />
          <Label x={104} y={84}>화면 설계.pdf</Label><Label x={104} y={108}>회의 기록.txt</Label></>}</>;
    case "alert":
      return <>{on && <><Box x={52} y={24} w={192} h={32} fill="var(--color-error-surface)" />
        <Label x={68} y={44} color={red}>연결이 끊겼어요</Label></>}
        <Box x={52} y={64} w={192} h={60} stroke={blue} />
        <Label x={68} y={88}>작성 중인 글</Label><Box x={136} y={76} w={2} h={16} fill={blue} /></>;
    case "meter":
      return <><Label x={48} y={60} strong>저장 공간</Label>
        <Label x={168} y={60}>{on ? "70" : "30"} / 100 GB</Label>
        <Box x={48} y={76} w={200} h={16} fill={line} /><Box x={48} y={76} w={on ? 140 : 60} h={16} fill={blue} /></>;
    case "file-upload":
      return <><Label x={148} y={56} center>프로필.png</Label>
        <Action x={92} y={76} w={112} secondary={on}>{on ? "업로드 완료" : "파일 전송"}</Action></>;
    case "textarea":
      return <><Box x={48} y={32} w={200} h={88} stroke={blue} />
        <Label x={64} y={60}>방문하고 싶어요.</Label>
        {on && <Label x={64} y={84}>언제 여나요?</Label>}
        <path d="M230 114l12-12m-5 12 5-5" stroke={muted} /></>;
    case "optgroup":
      return <><Box x={80} y={18} w={136} h={116} stroke={line} />
        {on && <><Label x={96} y={44} strong>수도권</Label><Label x={96} y={92} strong>영남권</Label></>}
        <Label x={on ? 112 : 96} y={on ? 64 : 56}>서울</Label>
        <Label x={on ? 112 : 96} y={on ? 112 : 80}>부산</Label></>;
    case "label":
    case "required":
      return <><Label x={56} y={48} strong>{name === "label" ? "이메일" : "신청자 이름 (필수)"}</Label>
        <Box x={56} y={60} w={184} h={36} stroke={on ? (name === "label" ? blue : red) : muted} />
        {on && (name === "label" ? <Box x={68} y={68} w={2} h={20} fill={blue} /> :
          <Label x={56} y={116} color={red}>이름을 입력해 주세요</Label>)}</>;
    case "disabled":
      return <><Box x={84} y={44} w={20} h={20} r={4} fill={on ? blue : paper} stroke={muted} />
        {on && <path d="M88 54l4 4 8-9" stroke={paper} strokeWidth={2} fill="none" />}
        <Label x={112} y={58}>약관 동의</Label>
        <Box x={84} y={80} w={128} h={32} fill={on ? blue : line} />
        <Label x={148} y={100} center color={on ? paper : ink}>다음</Label></>;
    case "readonly":
      return <><Label x={60} y={56} strong>주문 번호</Label>
        {on && <Label x={172} y={56} color={muted}>읽기 전용</Label>}
        <Box x={60} y={68} w={176} h={36} stroke={muted} />
        {on && <Box x={68} y={76} w={96} h={20} fill={pale} r={0} />}
        <Label x={72} y={90}>A-2030-1024</Label></>;
    case "live-region":
      return <><Box x={56} y={32} w={184} h={32} stroke={blue} />
        <Label x={72} y={52}>{on ? "모달" : "모"}</Label>
        <Box x={56} y={80} w={184} h={36} fill={pale} />
        <Label x={72} y={102} color={blue}>{on ? "검색 결과 1개" : "검색 결과 5개"}</Label></>;
  }
}

export function AdditionalExample({ name }: { name: Scene }) {
  return (
    <>
      <Box x={16} y={8} w={264} h={136} />
      {name === "animation" ? <Sample name={name} on /> : (
        <SwitchScene before={<Sample name={name} on={false} />} after={<Sample name={name} on />} />
      )}
    </>
  );
}
