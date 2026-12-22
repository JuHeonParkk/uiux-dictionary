# UIlingo

**매일 보는 UI, 정확한 이름으로.**

“상품 목록에서 정렬을 누르면 아래에서 올라오는 패널, 그걸 뭐라고 부르지?”

UIlingo는 화면의 생김새나 동작을 평소 쓰는 말로 검색할 수 있는 **개발자를 위한 한국어 UI/UX 사전**입니다. 이름이 떠오르지 않을 때는 움직임으로 찾고, 비슷한 용어가 헷갈릴 때는 같은 상황에서 무엇이 달라지는지 비교할 수 있습니다. 구현하려는 동작을 찾았다면 상세 화면에서 AI 요청문을 복사해 사용하세요.

![UIlingo 홈에서 ‘아래에서 올라오는 패널’로 바텀 시트를 찾는 예시](public/uilingo-og.png)

## 화면을 설명하는 말에서 구현 요청까지

1. **검색하기** — `아래에서 올라오는 패널`을 입력하면 **바텀 시트**가 검색됩니다. 함께 살펴볼 드로어와 모달은 검색 결과 수에 포함하지 않습니다.
2. **직접 확인하기** — 카드의 움직임을 보고 아무 곳이나 눌러 상세를 엽니다. 바텀 시트 예제에서 정렬 기준을 최신순으로 바꾸고 적용해 보세요.
3. **구분하기** — 바텀 시트와 드로어를 나란히 놓고, 어디에서 열리는지와 어떤 작업을 담는지 비교합니다.
4. **요청문 복사하기** — 상세 화면에서 **요청문 복사**를 누르고 `[상품 목록]`, `[정렬]` 등을 내 서비스에 맞게 바꿔 AI 도구에 붙여 넣습니다. 복사 권한이 없으면 직접 선택하거나 다시 시도할 수 있습니다.

> [상품 목록]의 [정렬]을 누르면 화면 아래에 모달형 바텀 시트를 열어 줘. 추천순과 최신순 중 하나를 골라 적용하면 목록을 갱신해 줘.
> 열리면 포커스를 시트 안으로 옮기고 배경 조작을 막아 줘. 닫기 버튼이나 Esc로 취소하면 정렬 버튼으로 포커스를 돌려줘.

요청문은 용어별로 미리 작성되어 있습니다. 검색과 복사에 AI 계정이나 API 키가 필요하지 않으며, 복사한 내용을 외부 AI 서비스로 전송하지 않습니다.

## 빠른 시작

개발 환경은 Node.js 22.14.0과 npm 10.9.2입니다. 프로젝트 루트에서 아래 두 명령을 실행한 뒤 [개발 서버](http://localhost:3000)를 엽니다.

```powershell
npm ci
npm run dev
```

| 해 볼 일 | 개발 서버에서 열기 |
| --- | --- |
| 일상 표현, 한글·영문 이름, 별칭, 초성으로 검색 | [홈](http://localhost:3000) · [전체 용어](http://localhost:3000/terms) |
| 검색어와 분류를 함께 적용 | [bottom sheet + 오버레이](http://localhost:3000/terms?q=bottom+sheet&category=overlay) |
| 예제를 조작하고 AI 요청문 복사 | [바텀 시트](http://localhost:3000/terms/bottom-sheet) |
| 헷갈리는 두 용어의 동작과 용도 비교 | [용어 비교 8개 주제](http://localhost:3000/compare) |
| 컴포넌트와 로딩 상태 확인 | [디자인 시스템](http://localhost:3000/design-system) · [로딩 미리보기](http://localhost:3000/design-system#loading) |

## 사전 사용법

**7개 분류, 100개 용어**에 한영 이름, 정의, 사용 상황, 동작 예시, 관련 용어, AI 요청문과 출처를 담았습니다. 바텀 시트, 모달, 드로어, 탭, 아코디언, 토스트, 스낵바, 체크박스, 라디오 버튼, 셀렉트는 상세에서 직접 조작할 수 있습니다.

패딩과 마진, 호버와 누름 상태, 읽기 전용과 비활성 상태도 직접 비교할 수 있습니다.

| 검색어 | 찾을 수 있는 용어 |
| --- | --- |
| `잠깐 뜨는 알림` | 토스트 · Toast |
| `상단 경로` | 브레드크럼 · Breadcrumb |
| `ㅂㅌㅅㅌ` | 바텀 시트 · Bottom Sheet |

- **화면 테마** — 기본은 시스템 설정입니다. 헤더의 테마 버튼으로 라이트, 다크, 시스템 순으로 변경하며 이 브라우저에서 선택을 기억합니다.
- **키보드** — 입력란 밖에서 `/` 또는 `Ctrl + K`(Mac은 `⌘ + K`)로 검색창에 이동합니다. ↑·↓로 추천을 고르고 Enter로 선택하거나 Esc로 닫습니다. Tab으로 카드에 이동한 뒤 Enter로 열 수 있습니다.
- **검색 조건** — ‘검색어 지우기’는 분류를 유지하고 ‘전체’는 분류만 해제합니다. ‘초기화’는 두 조건을 모두 지웁니다. 주소의 `q`와 `category`로 조건을 공유할 수 있고, 상세에서 ‘검색 결과’를 누르면 같은 조건으로 돌아갑니다. 같은 탭에서 30분 안에 돌아오면 보고 있던 카드와 스크롤 위치도 복원합니다.
- **즐겨찾기** — 카드나 상세에서 책갈피를 누르면 [즐겨찾기](http://localhost:3000/bookmarks)에 모입니다. 이 브라우저의 로컬 저장소에만 기록하며 개별 해제와 전체 삭제를 지원합니다.
- **최근 검색어** — 검색을 제출하거나 예문·검색 결과를 선택하면 해당 브라우저에 최대 5개를 저장합니다. 빈 검색창에서 개별 또는 전체 삭제할 수 있습니다. 저장이 차단돼도 검색은 동작합니다.
- **목록** — 검색어가 없으면 두 열 갤러리로, 좁은 화면에서는 한 열로 표시합니다. 처음 두 장을 렌더링하고 스크롤에 따라 여섯 장씩 추가합니다. 목록 끝의 버튼으로 남은 항목을 모두 펼칠 수 있습니다. 검색과 개수 집계에는 항상 전체 데이터를 사용합니다.
- **움직임** — 화면에 들어온 예시는 자동으로 반복됩니다. 기기에서 동작 줄이기를 켜면 예시는 결과 장면에서 멈추고, 책장 넘김과 스켈레톤의 밝기 변화도 멈춥니다.

### 용어 비교

상세 화면의 비교 링크를 누르면 두 동작을 나란히 볼 수 있습니다. 각 주제에는 상황별 선택 기준, 두 요소를 구분해 요청하는 예문과 참고 출처가 있습니다. 추천 주제는 `pair`로 공유합니다. **직접 비교**에서는 두 용어를 검색해 선택하고 비교하기를 누르세요. 순서를 바꾸거나 `left`와 `right`가 포함된 링크를 복사할 수 있습니다.

| 비교 주제 | 무엇을 살펴볼까요? |
| --- | --- |
| [모달과 다이얼로그](http://localhost:3000/compare?pair=modal-dialog) | 창이 열린 동안 배경을 조작할 수 있는지 |
| [바텀 시트와 드로어](http://localhost:3000/compare?pair=bottom-sheet-drawer) | 패널이 열리는 방향과 그 안에서 할 일 |
| [토스트와 스낵바](http://localhost:3000/compare?pair=toast-snackbar) | 짧은 결과 안내와 실행 취소 같은 후속 동작 |
| [체크박스와 라디오 버튼](http://localhost:3000/compare?pair=checkbox-radio-button) | 여러 항목을 동시에 선택할 수 있는지 |
| [탭과 아코디언](http://localhost:3000/compare?pair=tabs-accordion) | 선택한 내용이 나타나는 위치 |
| [툴팁과 팝오버](http://localhost:3000/compare?pair=tooltip-popover) | 설명만 읽는지, 그 안에서 버튼도 누르는지 |
| [셀렉트와 드롭다운 메뉴](http://localhost:3000/compare?pair=select-dropdown-menu) | 값을 고르는지, 작업을 실행하는지 |
| [로딩 스피너와 스켈레톤](http://localhost:3000/compare?pair=loading-spinner-skeleton) | 작업 진행 여부와 콘텐츠가 들어올 자리 |

## 개발 안내

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Base UI와 shadcn/ui를 사용합니다. `@/`는 `src/`를 가리킵니다.

| 변경하려는 내용 | 파일 또는 디렉터리 |
| --- | --- |
| 홈, 전체 용어와 상세, 비교 | [홈](src/app/page.tsx) · [용어](src/app/terms/) · [비교](src/app/compare/) |
| 문서 언어, 대표 주소와 공유 정보 | [루트 레이아웃](src/app/layout.tsx) · [사이트 설정](src/lib/site.ts) |
| 색상, 타이포그래피, 공통 UI와 로딩 | [전역 스타일](src/app/globals.css) · [컴포넌트](src/components/) · [shadcn 설정](components.json) |
| 검색 순위, 주소 생성, 자동 완성, 최근 검색과 카드 | [검색 로직](src/lib/search.ts) · [검색 화면](src/features/search/) |
| 반복 예시, 직접 체험, 요청문 복사 | [동작 예시](src/features/term-preview/) · [클립보드](src/features/prompt/) |
| 용어, 분류, 비교 주제 | [데이터](src/data/) · [비교 화면](src/features/compare/) |

### 용어 추가하기

1. [용어 목록](src/data/terms.ts)에 [콘텐츠 타입](src/data/term-types.ts)에 맞게 항목을 추가합니다. 배열 순서가 기본 카드 순서입니다. 이미 발행한 `slug`는 상세 링크를 유지하기 위해 그대로 둡니다.
2. [분류 목록](src/data/categories.ts)의 ID를 지정합니다. 필터는 이 목록 순서로 표시합니다. 별칭은 `aliases`, 사용자가 형태나 동작을 설명하는 말은 `searchPhrases`에 적습니다. 홈의 예문은 `homeSlugs`가 가리키는 용어의 첫 번째 표현입니다.
3. [미리보기 목록](src/features/term-preview/term-preview.tsx)에 같은 `slug`로 설명과 동작을 연결합니다. 관련 용어와 출처를 확인하고 검토일을 `updatedAt`에 기록합니다. [용어 테스트](tests/term-data.test.mjs)와 [출시 검사](tests/release.py)의 항목 수와 예상 주소도 함께 확인합니다.
4. 서비스 문구에 글자가 추가되면 아래 명령으로 Pretendard Variable의 글꼴 모음을 다시 만듭니다. 수정본은 UIlingo라는 이름과 [원본 OFL 라이선스](public/fonts/OFL.txt)로 제공합니다.

```powershell
uv run --python 3.11 --with fonttools==4.60.1 --with brotli==1.1.0 python scripts/subset_font.py
```

### 화면과 로딩 확인하기

- [디자인 시스템](http://localhost:3000/design-system)은 개발 전용입니다. 검색, 분류, 오류 안내, 복사 실패와 재시도, 브랜드 색상과 글자 스타일을 확인할 수 있습니다. 프로덕션에서는 404를 반환합니다.
- [로딩 상태](http://localhost:3000/design-system#loading)에서 **전체 화면 로딩 보기**를 누르고 Esc 또는 닫기로 돌아옵니다. 목록·상세·비교 스켈레톤도 펼쳐 볼 수 있습니다.
- 실제 접속과 화면 이동에서는 응답을 200ms 이상 기다릴 때 사전 로더가 나타납니다. 콘텐츠를 받으면 바로 사라집니다. 목록 내 검색과 분류 변경은 브라우저에서 즉시 처리합니다.
- 본문 좌우 여백은 16px, 같은 묶음 안 간격은 8px, 묶음 사이는 24px입니다. 모든 페이지의 헤더, 본문과 푸터는 같은 기준선에 맞추고 최대 폭을 824px로 제한합니다.

### 코드 검사와 빌드

프로젝트 루트에서 실행합니다. 빌드한 결과를 직접 확인하려면 개발 서버를 종료한 뒤 `npm start`를 실행합니다.

```powershell
npm run test:terms
npm run test:search
npm run test:compare
npm run lint
npm run typecheck
npm run build
```

## Docker Desktop에서 실행

Windows PowerShell 7에서 Docker Desktop의 Linux 컨테이너 엔진을 실행한 뒤 아래 명령을 사용합니다. 처음 실행할 때와 변경 사항을 반영할 때 같은 명령을 사용합니다.

```powershell
./scripts/deploy-local.ps1
```

[실행 스크립트](scripts/deploy-local.ps1)는 로컬 Docker 연결을 확인하고 컨테이너에서 코드와 데이터를 검사합니다. 이어서 Next.js standalone 이미지를 빌드하고 웹 서버와 Caddy를 실행한 뒤 전체 용어 화면의 응답을 확인합니다.

| 주소 | 용도 |
| --- | --- |
| [http://localhost:3210](http://localhost:3210) | 이 PC에서 실행 중인 Docker 빌드 확인 |
| [https://localhost:3443](https://localhost:3443) | Caddy의 로컬 인증서로 HTTPS 연결 확인 |

두 포트는 이 PC의 루프백 주소에만 연결됩니다. 다른 기기에서는 접속할 수 없습니다. 대표 주소, 사이트맵과 공유 이미지의 기본 주소는 `http://localhost:3210`입니다. 바꾸려면 빌드 전에 `SITE_URL`을 지정합니다. 이 값만으로 서비스가 외부에 공개되지는 않습니다.

GitHub Actions는 `main`을 대상으로 하는 PR, `main` 푸시 또는 수동 실행 시 임시 환경에서 컨테이너 빌드와 HTTP·HTTPS 응답을 검사합니다. 검사 후 컨테이너를 종료하며 이 PC에 변경 내용을 자동 배포하지 않습니다.

<details>
<summary>실행 상태, 로그, 로컬 인증서 확인과 종료</summary>

시작에 실패하면 3210·3443 포트가 사용 중인지 확인하고 컨테이너 상태와 로그를 살펴보세요.

```powershell
docker compose ps
docker compose logs --tail 100
```

Caddy의 로컬 인증 기관을 운영체제가 신뢰하지 않으면 브라우저 경고가 나타날 수 있습니다. 아래 명령은 운영체제 설정을 바꾸지 않고 해당 연결만 검증합니다.

```powershell
$ca = New-TemporaryFile
docker compose cp https:/data/caddy/pki/authorities/local/root.crt $ca.FullName
curl.exe --cacert $ca.FullName -fsS https://localhost:3443/terms -o NUL
Remove-Item -LiteralPath $ca.FullName
```

`docker compose down`으로 종료합니다. 인증 기관의 개인 키가 들어 있는 Caddy 데이터 볼륨은 유지되며 외부에 공유하지 않습니다.

</details>

## 검색과 링크 공유

- 용어 상세의 **링크 복사**는 개인 검색어와 분류를 제외한 주소를 복사합니다. 비교 화면에서는 현재 추천 주제 또는 두 용어와 순서를 포함합니다.
- 상세에는 [DefinedTerm](https://schema.org/DefinedTerm) 구조화 데이터와 한영 이름, 정의를 담은 1200×630 공유 이미지를 제공합니다. [Next.js ImageResponse](https://nextjs.org/docs/app/api-reference/functions/image-response)에서 쓸 서버용 글꼴은 본문 글꼴과 함께 생성합니다.
- 공개 시 실제 HTTPS 도메인을 `SITE_URL`로 설정해 빌드하고 `/robots.txt`, `/sitemap.xml`, `/og/bottom-sheet`를 외부에서 확인하세요. 소유권을 확인한 뒤 검색 서비스에 사이트맵을 제출할 수 있습니다. 즐겨찾기는 색인 대상에서 제외했습니다.

## 브라우저 테스트

[uv](https://docs.astral.sh/uv/)로 Python 3.11과 Playwright를 실행합니다. 호환되는 브라우저가 있으면 설치 단계는 생략합니다.

```powershell
uv run --python 3.11 --with playwright==1.63.0 python -m playwright install chromium firefox webkit
```

**개발 서버**를 실행한 상태에서 반응형 배치, 한글 입력, 키보드 조작, 로딩과 카드 이동을 검사합니다. 디자인 시스템의 복사 거부와 재시도는 모의 클립보드로 검증합니다.

```powershell
uv run --python 3.11 --with playwright==1.63.0 python -B tests/design_system.py --port 3000
uv run --python 3.11 --with playwright==1.63.0 python -B tests/term_search.py --port 3000
```

**프로덕션 빌드**는 Docker 실행 후 아래 명령으로 검사합니다. Chromium, Firefox, WebKit에서 검색·상세·비교·직접 체험을 확인합니다. Chromium에서는 103개 대표 주소, 100개 요청문, 브라우저 클립보드, 404 처리와 움직임 감소도 검사합니다.

```powershell
uv run --python 3.11 --with playwright==1.63.0 python -B tests/release.py
```

특정 브라우저만 검사하려면 `--browser chromium`, `--browser firefox` 또는 `--browser webkit`을 붙입니다. `npm start`로 실행했다면 `--port 3000`을, 빌드 시 대표 주소를 변경했다면 `--origin`에 해당 주소를 지정합니다.
