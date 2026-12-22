import { Action, Box, Label, Lines, SwitchScene, blue, ink, line, muted, pale, paper, red } from "./parts";
import { exampleStyles as styles } from "./parts";

type State = { end: boolean };

function Sidebar({ end }: State) {
  return (
    <>
      <Box x={32} y={24} w={80} h={104} fill={pale} />
      <Box x={36} y={end ? 76 : 32} w={72} h={36} fill={blue} />
      <Label x={48} y={54} color={end ? ink : paper}>개요</Label>
      <Label x={48} y={98} color={end ? paper : ink}>설치</Label>
      <Label x={128} y={56} strong>{end ? "설치 방법" : "프로젝트 개요"}</Label>
      <Box x={128} y={72} w={end ? 88 : 116} h={8} fill={line} />
      <Box x={128} y={88} w={end ? 128 : 80} h={8} fill={line} />
    </>
  );
}

function Header({ end }: State) {
  return (
    <>
      <Box x={32} y={24} w={end ? 164 : 232} h={44} fill={pale} />
      <Label x={40} y={50} strong color={blue}>STORE</Label>
      <Label x={end ? 140 : 156} y={50}>{end ? "☰ 메뉴" : "신상품　 인기　 할인"}</Label>
      <Box x={32} y={76} w={end ? 164 : 232} h={48} fill={line} />
    </>
  );
}

function Footer({ end }: State) {
  return (
    <>
      <Lines y={28} short />
      {end ? <>
        <Box x={24} y={80} w={248} h={56} fill={ink} />
        <Label x={148} y={112} color={paper} center>이용 약관　 ·　 문의하기</Label>
      </> : <Lines y={84} />}
    </>
  );
}

function Divider({ end }: State) {
  return (
    <>
      <Label x={48} y={52} strong>알림 설정</Label>
      {end && <path d="M40 76h216" stroke={muted} strokeWidth={2} />}
      <Label x={48} y={108} strong>계정 설정</Label>
    </>
  );
}

function Picture({ second = false }: { second?: boolean }) {
  return (
    <>
      <Box x={48} y={24} w={200} h={80} fill={second ? ink : pale} />
      <circle cx={second ? 80 : 208} cy={48} r={12} fill={second ? paper : "#ffb761"} />
      <path d={second ? "M64 96l88-48 80 48Z" : "M64 96l48-48 40 40 28-20 48 28Z"} fill={second ? line : blue} />
    </>
  );
}

function Carousel() {
  return (
    <>
      <svg x={48} y={24} width={200} height={80} viewBox="48 24 200 80" overflow="hidden">
        <g className={styles.photos}>
          <Picture />
          <g transform="translate(208 0)"><Picture second /></g>
        </g>
      </svg>
      <SwitchScene
        before={<Label x={148} y={124} center>‹　1 / 2　›</Label>}
        after={<Label x={148} y={124} center>‹　2 / 2　›</Label>}
      />
    </>
  );
}

function Dropdown({ end }: State) {
  return (
    <>
      <Label x={40} y={46}>기획안.pdf</Label>
      <Action x={176} y={28} w={80}>더보기 ▾</Action>
      {end && <>
        <Box x={152} y={60} w={104} h={68} stroke={line} />
        <Label x={168} y={84}>이름 변경</Label>
        <Label x={168} y={112}>복제</Label>
      </>}
    </>
  );
}

function Stepper({ end }: State) {
  return (
    <>
      <path d="M64 60h168" stroke={line} strokeWidth={4} />
      {["주소", "결제", "확인"].map((name, i) => (
        <g key={name}>
          <circle cx={64 + i * 84} cy={60} r={16} fill={i <= Number(end) ? blue : pale} />
          <Label x={64 + i * 84} y={64} center color={i <= Number(end) ? paper : muted}>{end && !i ? "✓" : i + 1}</Label>
          <Label x={64 + i * 84} y={100} center strong={i === Number(end)}>{name}</Label>
        </g>
      ))}
    </>
  );
}

function Anchor({ end }: State) {
  return (
    <>
      <Label x={40} y={44} color={blue}>{end ? "#install" : "목차　·　설치 ↓"}</Label>
      <Label x={40} y={76} strong>{end ? "설치 방법" : "시작하기"}</Label>
      <Box x={40} y={92} w={end ? 216 : 144} h={8} fill={line} />
      <Box x={40} y={108} w={end ? 144 : 216} h={8} fill={line} />
    </>
  );
}

function Hamburger({ end }: State) {
  return (
    <>
      {end ? <path stroke={blue} strokeWidth={2} d="M46 34l18 18m0-18L46 52" />
        : <path stroke={blue} strokeWidth={2} d="M44 36h22m-22 7h22m-22 7h22" />}
      <Label x={80} y={48} strong>문서함</Label>
      {end ? <>
        <Box x={40} y={60} w={216} h={68} fill={pale} />
        <Label x={56} y={84}>홈</Label>
        <Label x={56} y={112}>내 문서</Label>
      </> : <Lines y={80} />}
    </>
  );
}

function Toggle() {
  return (
    <>
      <Label x={44} y={80} strong>푸시 알림</Label>
      <SwitchScene before={<>
        <Label x={152} y={80} color={muted}>꺼짐</Label>
        <Box x={192} y={60} w={60} h={32} fill={muted} r={16} />
      </>} after={<>
        <Label x={152} y={80} color={blue}>켜짐</Label>
        <Box x={192} y={60} w={60} h={32} fill={blue} r={16} />
      </>} />
      <g className={styles.knob}><circle cx={236} cy={76} r={12} fill={paper} /></g>
    </>
  );
}

function Slider() {
  return (
    <>
      <Label x={48} y={56} strong>음량</Label>
      <SwitchScene before={<Label x={224} y={56} color={blue}>20</Label>}
        after={<Label x={224} y={56} color={blue}>80</Label>} />
      <Box x={48} y={88} w={200} h={8} fill={line} />
      <g className={styles.volume}><Box x={48} y={88} w={160} h={8} fill={blue} /></g>
      <g className={styles.handle}><circle cx={208} cy={92} r={10} fill={blue} /></g>
    </>
  );
}

function Calendar({ end }: State) {
  return (
    <>
      <Label x={48} y={48} strong>예약일</Label>
      <Label x={136} y={48} color={blue}>{end ? "5월 15일" : "날짜 선택"}</Label>
      <Box x={48} y={68} w={200} h={48} fill={pale} />
      {end && <circle cx={148} cy={92} r={16} fill={blue} />}
      {[13, 14, 15, 16, 17].map((day, i) => (
        <Label key={day} x={68 + 40 * i} y={96} color={end && day === 15 ? paper : ink} center>{day}</Label>
      ))}
    </>
  );
}

function Search({ end }: State) {
  return (
    <>
      <Box x={40} y={28} w={216} h={36} stroke={end ? blue : line} />
      <circle cx={58} cy={44} r={6} fill="none" stroke={muted} strokeWidth={2} />
      <path d="M62 48l6 6" stroke={muted} strokeWidth={2} />
      <Label x={80} y={50} color={end ? ink : muted}>{end ? "카드" : "용어 검색"}</Label>
      <Label x={48} y={96} strong>{end ? "카드" : "카드　 그리드　 컨테이너"}</Label>
    </>
  );
}

function Combo({ end }: State) {
  return (
    <>
      <Box x={48} y={24} w={200} h={36} stroke={blue} />
      <Label x={64} y={46}>{end ? "서" : "도시 입력"}</Label>
      <path d="M220 40l5 5 5-5" fill="none" stroke={ink} />
      {end && <>
        <Box x={48} y={64} w={200} h={64} stroke={line} />
        <Box x={52} y={68} w={192} h={28} fill={pale} />
        <Label x={64} y={86} color={blue}>서울</Label>
        <Label x={64} y={116}>서산</Label>
      </>}
    </>
  );
}

function Popover({ end }: State) {
  return (
    <>
      <Action x={44} y={36}>공유</Action>
      {end && <>
        <Box x={120} y={32} w={128} h={88} fill={pale} />
        <path d="M112 48l12-8v16Z" fill={pale} />
        <Label x={136} y={60}>전체 공개 ▾</Label>
        <Action x={136} y={76} w={96}>링크 복사</Action>
      </>}
    </>
  );
}

function Floating({ end }: State) {
  return (
    <>
      <Lines y={end ? 24 : 44} short />
      <Lines y={end ? 72 : 92} />
      <circle cx={232} cy={104} r={20} fill={blue} />
      <path d="M224 104h16m-8-8v16" stroke={paper} strokeWidth={2} />
    </>
  );
}

function Lightbox({ end }: State) {
  return end ? <>
    <Box x={24} y={16} w={248} h={120} fill={ink} />
    <g transform="translate(0 12)"><Picture /></g>
    <Label x={248} y={32} color={paper}>×</Label>
  </> : <>
    <g transform="translate(20 36) scale(.56)"><Picture /></g>
    <Label x={176} y={76}>사진 보기</Label>
  </>;
}

function Progress() {
  return (
    <>
      <Label x={48} y={56} strong>파일 업로드</Label>
      <SwitchScene before={<Label x={216} y={56} color={blue}>25%</Label>}
        after={<Label x={216} y={56} color={blue}>75%</Label>} />
      <Box x={48} y={80} w={200} h={16} fill={pale} />
      <g className={styles.progress}><Box x={48} y={80} w={150} h={16} fill={blue} /></g>
    </>
  );
}

function Badge({ end }: State) {
  return (
    <>
      <Box x={48} y={52} w={200} h={48} fill={pale} />
      <Label x={68} y={80} strong>받은 편지함</Label>
      <circle cx={220} cy={76} r={end ? 14 : 12} fill={red} />
      <Label x={220} y={80} color={paper} center>{end ? 3 : 2}</Label>
    </>
  );
}

function Banner({ end }: State) {
  return (
    <>
      {end && <>
        <Box x={32} y={24} w={232} h={44} fill={ink} />
        <Label x={44} y={50} color={paper}>오늘 22시 점검 예정　 자세히 ›</Label>
      </>}
      <Lines y={end ? 84 : 28} />
      {!end && <Lines y={84} short />}
    </>
  );
}

function InlineMessage({ end }: State) {
  return (
    <>
      <Label x={48} y={44}>비밀번호</Label>
      <Box x={48} y={52} w={200} h={36} stroke={end ? red : line} />
      <Label x={64} y={76}>•••••</Label>
      {end && <Label x={48} y={112} color={red}>8자 이상 입력해 주세요.</Label>}
    </>
  );
}

function Affordance({ end }: State) {
  return (
    <>
      {["자료 수집", "일정 조율"].map((title, i) => (
        <g key={title} transform={`translate(0 ${32 + (end ? 1 - i : i) * 48})`}>
          <Box x={48} y={0} w={200} h={40} fill={i ? pale : blue} />
          <path d="M64 14h2m4 0h2m-8 6h2m4 0h2m-8 6h2m4 0h2" strokeWidth={2} stroke={i ? ink : paper} />
          <Label x={96} y={24} color={i ? ink : paper}>{title}</Label>
        </g>
      ))}
    </>
  );
}

function Feedback({ end }: State) {
  return (
    <>
      <Label x={40} y={52} strong>화면 설계</Label>
      <Label x={188} y={52} color={end ? blue : muted}>{end ? "저장 완료" : "저장 중…"}</Label>
      <Lines y={76} short />
    </>
  );
}

function Like({ end }: State) {
  return (
    <>
      <path d="M132 92l-16-16a10 10 0 0 1 16-12a10 10 0 0 1 16 12Z"
        stroke={red} fill={end ? red : paper} strokeWidth={2} />
      <Label x={164} y={80} strong>{end ? 13 : 12}</Label>
    </>
  );
}

function Usability({ end }: State) {
  return (
    <>
      <Label x={48} y={56} strong>배송지 변경</Label>
      <Action x={48} y={76} w={200}>{end ? "주소 저장" : "처리"}</Action>
    </>
  );
}

function Space({ end }: State) {
  return (
    <>
      <Label x={48} y={40}>주소</Label>
      <Box x={48} y={48} w={200} h={16} fill={pale} />
      <Label x={48} y={end ? 96 : 80}>연락처</Label>
      <Box x={48} y={end ? 104 : 88} w={200} h={16} fill={pale} />
    </>
  );
}

function Hierarchy({ end }: State) {
  return (
    <>
      <Label x={48} y={44}>총 결제 금액</Label>
      <text x={48} y={84} fill={end ? blue : ink} fontWeight={end ? 700 : 500} fontSize={end ? 24 : 12}>18,000원</text>
      <Label x={48} y={112} color={end ? muted : ink}>할인 2,000원 적용</Label>
    </>
  );
}

function Typography({ end }: State) {
  return (
    <>
      <Label x={48} y={44} strong={end}>글을 읽기 쉽게</Label>
      <Label x={48} y={72}>문장이 길어질 때는</Label>
      <Label x={48} y={end ? 100 : 86}>행간을 확인해 보세요.</Label>
    </>
  );
}

function Tokens({ end }: State) {
  const color = end ? blue : ink;
  return (
    <>
      <Box x={48} y={32} w={20} h={20} fill={color} r={4} />
      <Label x={80} y={46}>color.action</Label>
      <Box x={48} y={76} w={96} h={36} fill={color} />
      <Label x={96} y={98} color={paper} center>적용</Label>
      <Label x={172} y={98} color={color} strong>상세 보기</Label>
    </>
  );
}

const examples = {
  "sidebar": Sidebar,
  "header": Header,
  "footer": Footer,
  "divider": Divider,
  "carousel": Carousel,
  "dropdown-menu": Dropdown,
  "stepper": Stepper,
  "anchor": Anchor,
  "hamburger-menu": Hamburger,
  "toggle": Toggle,
  "slider": Slider,
  "date-picker": Calendar,
  "search-field": Search,
  "combobox": Combo,
  "popover": Popover,
  "floating-action-button": Floating,
  "lightbox": Lightbox,
  "progress-bar": Progress,
  "badge": Badge,
  "banner": Banner,
  "inline-message": InlineMessage,
  "affordance": Affordance,
  "feedback": Feedback,
  "microinteraction": Like,
  "usability": Usability,
  "whitespace": Space,
  "visual-hierarchy": Hierarchy,
  "typography": Typography,
  "design-tokens": Tokens,
};

export function Example({ name }: { name: keyof typeof examples }) {
  const Scene = examples[name];
  const continuous = name === "toggle" || name === "slider" || name === "progress-bar" || name === "carousel";
  return (
    <>
      <Box x={24} y={16} w={248} h={120} />
      {continuous ? <Scene end /> : <SwitchScene before={<Scene end={false} />} after={<Scene end />} />}
    </>
  );
}
