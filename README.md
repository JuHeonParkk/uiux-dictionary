# UIlingo

일상 표현으로 화면 요소의 이름과 쓰임을 찾는 한국어 사전입니다. 홈에서 보이는 모양이나 동작을 입력하면 관련 용어를 찾고, 상세에서 AI 요청문을 복사할 수 있습니다.

## 개발 서버

Node.js 22.14.0과 npm 10.9.2로 구성했습니다. 저장소를 처음 내려받았다면 프로젝트 루트에서 `npm ci`로 의존성을 설치합니다.

```powershell
npm run dev
```

[로컬 개발 화면](http://localhost:3000)을 열고 `src/app/page.tsx`를 수정하면 변경 사항을 바로 확인할 수 있습니다.

## 용어 검색

7개 분류에서 용어 60개를 찾을 수 있습니다. 각 용어에 반복 동작 예시와 AI 요청문이 있습니다. 바텀 시트, 모달, 드로어, 탭, 아코디언, 토스트, 스낵바, 체크박스, 라디오 버튼, 셀렉트는 상세 화면에서 직접 조작할 수도 있습니다.

검색창으로 이동하려면 입력란 밖에서 `/` 또는 `Ctrl+K`(Mac에서는 `⌘K`)를 누릅니다. 초성으로도 검색할 수 있습니다. 예를 들어 `ㅂㅌㅅㅌ`를 입력하고 방향키와 Enter로 바텀 시트를 선택하거나 Esc로 추천을 닫습니다. 오타로 추정한 용어는 검색 결과 수와 별도로 표시합니다.

검색을 제출하거나 예문·검색 결과를 선택하면 현재 브라우저에 최근 검색어를 최대 5개 저장합니다. 빈 검색창을 선택하면 개별 삭제와 전체 삭제를 할 수 있습니다. 브라우저가 저장을 제한해도 검색은 동작합니다.

홈에서 ‘아래에서 올라오는 패널’을 선택하면 바텀 시트가 검색됩니다. 드로어와 모달은 결과 수에 포함하지 않고 관련 용어로 표시합니다. 검색어가 비어 있으면 전체 갤러리가 열립니다.

[전체 용어](http://localhost:3000/terms)에서 한영 이름, 별칭, 일상 표현을 실시간으로 검색하고 분류 하나를 선택할 수 있습니다. ‘검색어 지우기’는 분류를 유지하고 ‘전체’는 분류만 해제합니다. ‘초기화’는 두 조건을 모두 지웁니다.

[검색 주소 예시](http://localhost:3000/terms?q=bottom+sheet&category=overlay)처럼 `q`와 `category`로 조건을 공유합니다. 브라우저에서 검색하므로 키 입력마다 서버에 질의하지 않습니다. 상세에서 ‘검색 결과’를 누르거나 뒤로 가면 목록으로 돌아옵니다.

## Docker Desktop에서 실행

Windows PowerShell 7에서 Docker Desktop의 Linux 컨테이너 엔진을 실행하고 프로젝트 루트에서 다음 명령을 사용합니다.

```powershell
./scripts/deploy-local.ps1
```

스크립트는 로컬 Docker 컨텍스트에서 테스트와 정적 검사를 진행하고 Next.js standalone 이미지를 빌드합니다. 웹 서버와 Caddy를 실행한 뒤 갤러리 응답을 확인합니다. 실행 중인 컨테이너를 업데이트할 때도 같은 명령을 사용합니다. 3210번과 3443번 포트를 다른 프로세스가 점유하고 있다면 먼저 확인하세요.

- 기본 접속 주소는 [http://localhost:3210](http://localhost:3210)입니다. 두 포트 모두 PC의 루프백 주소에만 연결됩니다.
- HTTPS 점검 주소는 [https://localhost:3443](https://localhost:3443)입니다. Caddy가 로컬 인증 기관으로 인증서를 발급합니다. 운영체제의 신뢰 저장소를 변경하지 않으므로 브라우저 경고가 나타날 수 있습니다. 아래 명령은 해당 인증 기관의 공개 인증서로 이 연결만 검증합니다.
- 대표 주소, 사이트맵, 공유 이미지의 기본 주소는 `http://localhost:3210`입니다. 바꾸려면 `SITE_URL` 환경 변수에 기본 주소를 지정한 뒤 이미지를 다시 빌드합니다.
- GitHub Actions는 PR과 main에서 컨테이너 검사와 HTTP·HTTPS 테스트를 실행합니다. 실행이 끝나면 임시 환경을 닫습니다. 이 PC에 반영하는 단계는 로컬 배포 스크립트가 담당합니다.

```powershell
docker compose ps
docker compose logs --tail 100
$ca = New-TemporaryFile
docker compose cp https:/data/caddy/pki/authorities/local/root.crt $ca.FullName
curl.exe --cacert $ca.FullName -fsS https://localhost:3443/terms -o NUL
Remove-Item -LiteralPath $ca.FullName
```

`docker compose down`은 로컬 서비스를 중지합니다. Caddy 데이터 볼륨은 유지됩니다. 인증 기관 개인 키가 들어 있는 볼륨은 외부에 공유하지 마세요.

## 디자인 시스템

개발 서버의 [디자인 시스템](http://localhost:3000/design-system)에서 검색창·필터·버튼·배지와 색상, 글자 스타일을 확인합니다. 프로덕션 빌드에서는 이 경로에 404를 반환합니다.

- 검색을 제출하면 입력한 문구와 선택한 분류를 표시합니다. ‘검색 오류 상태 보기’로 오류 안내를 확인할 수 있습니다.
- ‘요청문 복사’는 화면에 보이는 예문을 실제 클립보드에 씁니다. 브라우저에서 쓰기를 거부하면 수동 복사 안내와 재시도 버튼이 나타납니다.
- 공통 콘텐츠 폭은 `page-width`로 맞춥니다. 간격은 같은 묶음 안에서 `gap-2`(8px), 기본 안쪽 여백은 `p-4`(16px), 묶음 사이는 `gap-6`(24px)을 사용합니다.

## 프로젝트 구조

| 경로 | 역할 |
| --- | --- |
| `src/app/page.tsx` | 소개, 홈 검색과 예문 |
| `src/app/terms/` | 갤러리, 검색 결과와 용어 상세 |
| `src/app/layout.tsx` | 공통 레이아웃, 문서 언어와 메타데이터 |
| `src/app/globals.css` | Tailwind CSS와 shadcn/ui 테마 |
| `src/components/ui/` | 공통 버튼, 배지, 검색창, 단일 선택 필터 |
| `src/components/layout/` | 헤더, 본문 건너뛰기와 푸터 |
| `src/features/search/` | 검색 입력, 주소와 목록 표시 |
| `src/features/term-preview/` | 용어별 동작 예시와 반복 재생 |
| `src/features/prompt/` | 요청문 복사와 상태 안내 |
| `src/data/` | 용어, 분류, 홈 검색 예문과 콘텐츠 타입 |
| `src/lib/search.ts` | 검색용 데이터 추출, 일치 순위, 관련 용어와 주소 생성 |
| `components.json` | shadcn/ui 설정과 경로 별칭 |

`@/`는 `src/`를 가리킵니다. 새 UI 컴포넌트는 프로젝트 루트에서 `npx shadcn add input`과 같은 명령으로 추가합니다.

## 용어 데이터

[분류 목록](src/data/categories.ts)의 순서가 필터 순서이고, [용어 목록](src/data/terms.ts)의 순서가 기본 갤러리 순서입니다. 기존 상세 주소를 유지하려면 발행한 `slug`를 그대로 두세요. 별칭은 `aliases`에, 화면의 모양과 동작을 설명하는 표현은 `searchPhrases`에 씁니다. 홈 예문은 `homeSlugs`가 가리키는 용어의 첫 번째 일상 표현을 사용합니다.

전체 용어는 첫 3개를 먼저 보여 주고 스크롤에 따라 6개씩 추가합니다. 키보드로 목록 끝의 버튼을 누르면 남은 결과를 모두 펼칩니다. 검색과 개수 집계는 항상 전체 데이터에 적용합니다.

본문이나 UI 문구를 수정한 뒤에는 `uv run --python 3.11 --with fonttools==4.60.1 --with brotli==1.1.0 python scripts/subset_font.py`로 Pretendard Variable의 글자 모음을 갱신합니다. OFL 라이선스에 따라 수정한 글꼴의 이름을 UIlingo로 바꾸고 원본 라이선스를 함께 제공합니다.

용어를 추가할 때는 [미리보기 목록](src/features/term-preview/term-preview.tsx)에도 같은 `slug`로 동작 설명과 예시를 연결합니다. 움직임 감소를 설정하면 예시가 결과 장면에서 멈춥니다.

설명과 출처를 검토한 날을 `updatedAt`에 기록합니다. 용어를 추가하거나 분류를 변경하면 [데이터 테스트](tests/term-data.test.mjs)의 예상 목록도 함께 검토하세요.

## 출시 전 검증

로컬 Compose 환경을 실행한 뒤 다음 명령으로 세 브라우저의 검색·상세·비교 흐름과 키보드 조작을 확인합니다. Chromium에서는 63개 대표 주소와 60개 요청문, 실제 브라우저 클립보드, 404 처리, 움직임 감소도 확인합니다.

```powershell
uv run --python 3.11 --with playwright==1.63.0 python -m playwright install chromium firefox webkit
uv run --python 3.11 --with playwright==1.63.0 python -B tests/release.py
```

`--browser chromium`, `--browser firefox`, `--browser webkit` 중 하나로 범위를 좁힐 수 있습니다. 로컬 HTTP 포트를 바꿨다면 `--port`, 빌드의 대표 주소를 바꿨다면 `--origin`을 지정합니다. 실제 복사 검사는 테스트 전용 헤드리스 Chromium에서 진행합니다. 개발용 디자인 시스템에서는 모의 클립보드로 거부·재시도를 검사합니다.

## 검증 및 실행

- `npm run lint`로 ESLint 규칙을 검사합니다.
- `npm run test:terms`로 발행 주소, 분류, 필수 항목, 관련 용어, 홈 예문과 출처 형식을 검사합니다. Node.js 22.14.0의 TypeScript 타입 제거 기능을 사용합니다.
- `npm run test:search`로 검색 순위, 분류 조합, 추천과 주소 생성을 검사합니다.
- `npm run test:compare`로 두 비교 주제와 발행 용어의 연결을 검사합니다.
- `npm run typecheck`로 라우트 타입을 생성하고 TypeScript를 검사합니다.
- `npm run build`로 프로덕션 빌드를 생성합니다.
- 개발 서버를 종료한 뒤 `npm start`로 빌드 결과를 실행합니다.

개발 서버가 실행 중일 때 다음 명령으로 반응형 배치, 한글 입력, 키보드 조작과 복사 피드백을 검사합니다. 디자인 시스템 검사는 모의 클립보드를 사용합니다.

```powershell
uv run --python 3.11 --with playwright==1.63.0 python -m playwright install chromium
uv run --python 3.11 --with playwright==1.63.0 python tests/design_system.py --port 3000
uv run --python 3.11 --with playwright==1.63.0 python tests/term_search.py --port 3000
```

로컬에 호환되는 Chromium이 있으면 설치 명령은 생략합니다. 개발 서버의 포트에 맞게 `--port` 값을 지정합니다.
