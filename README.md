# dfluid-project

디자인 시안(1680px 기준)을 **Next.js 16 App Router**로 구현한 랜딩 페이지 과제입니다.
서버/클라이언트 경계를 최소 단위로 나누고, 반응형 레이아웃과 폼 검증을 라이브러리 없이 직접 설계했습니다.

- **배포:** https://dfluid-project-edcy.vercel.app
- **저장소:** https://github.com/seungyyy/dfluid-project

<!-- TODO: 스크린샷 또는 데모 GIF -->

---

## 🛠 1. 개발 환경 및 기술 스택

| 분류      | 선택                                                       |
| --------- | ---------------------------------------------------------- |
| Language  | TypeScript 5.x (`strict`)                                  |
| Framework | Next.js 16.5 (App Router), React 19.3                      |
| Styling   | Tailwind CSS 4 (Turbopack 로더), `clsx` + `tailwind-merge` |
| State     | React Context + `useState`, `useActionState`               |
| Testing   | Vitest 4, Testing Library, jsdom                           |
| Quality   | ESLint 9, Prettier, Husky, commitlint, lint-staged         |
| Runtime   | Node.js 22.x (Next.js 16 요구 사항 `>=20.9.0`)             |
| Package   | Yarn 4.19.0 (Corepack, 저장소에 릴리스 포함)               |

### 왜 이 선택이었는가

**상태 관리 — 외부 라이브러리 대신 Context + `useState`**
전역으로 공유할 상태가 장소 섹션의 **지역·연도 두 개뿐**입니다. Redux나 Zustand를 들이면
스토어·액션·셀렉터라는 보일러플레이트가 상태의 양보다 커지므로, React 내장 기능으로 충분하다고 판단했습니다.
대신 Context의 약점인 **"Provider 값이 바뀌면 소비자가 모두 리렌더된다"** 는 점을 고려해,
필터 결과를 렌더마다 다시 계산하지 않고 상태로 들고 있다가 클릭 시점에만 갱신합니다.

- 트레이드오프: 상태가 더 늘어나면 Context 하나로는 리렌더 범위를 쪼갤 수 없습니다.
  그때는 Provider를 분리하거나 외부 스토어로 옮기는 것이 맞다고 보고, 교체 지점을
  `PlaceProvider` 한 곳으로 모아 두었습니다.

**폼 — `useActionState` (React 19)**
제출 중 상태(`isPending`)를 직접 만들지 않아도 되고, 폼 액션이 `FormData`를 받는 순수 함수라
**UI 없이 단위 테스트가 가능**합니다. 실제로 `updatEmail`은 컴포넌트와 분리해 따로 검증합니다.

- 트레이드오프: 검증 라이브러리(react-hook-form, zod)를 쓰면 스키마 선언만으로 끝날 일을
  직접 짰습니다. 필드가 이메일 하나뿐이라 의존성 추가가 과하다고 봤지만, 필드가 늘어나면
  라이브러리 도입이 더 낫습니다.

**테스트 — Jest 대신 Vitest**
Vite 기반이라 ESM/TSX 변환 설정 비용이 거의 없고, Vite 8의 `resolve.tsconfigPaths`가
`tsconfig.json`의 경로 별칭을 그대로 해석해 **별도 moduleNameMapper를 유지할 필요가 없습니다.**

**유틸 — `clsx` + `tailwind-merge`를 `cn()`으로 묶음**
Tailwind 유틸리티는 명시도가 모두 같아서, 승자는 `class` 속성에 쓴 순서가 아니라
**생성된 스타일시트의 순서**로 정해집니다. 그래서 조건부로 덧붙인 클래스가 기본값을 못 덮는 일이
생깁니다. `tailwind-merge`가 충돌하는 유틸리티를 뒤에 온 값만 남기고 정리해 이 문제를 없앱니다.

---

## ⚙️ 2. 시작 가이드 (Quick Start)

```bash
# 1. 저장소 복제
git clone https://github.com/seungyyy/dfluid-project.git
cd dfluid-project

# 2. Yarn 4 활성화 (Node 16.10 이상에 내장)
corepack enable

# 3. 의존성 설치
yarn install

# 4. 환경변수 파일 생성 (아래 2-1 참고)
#    프로젝트 루트에 .env-cmdrc.json 을 만듭니다

# 5. 개발 서버 실행 → http://localhost:3000
yarn dev
```

별도의 DB나 백엔드 서버는 필요 없습니다. 장소·프로필 데이터는 `src/data`의 정적 모듈이고,
외부 통신은 배경 이미지를 받아오는 **Unsplash API 호출 한 건**뿐입니다.

### 2-1. 환경변수

`.env-cmdrc.json`은 API 키를 담고 있어 저장소에 포함하지 않았습니다. 루트에 아래 형식으로 만들어 주세요.

```json
{
  "dev": {
    "PORT": "3000",
    "NEXT_PUBLIC_ENV": "local",
    "NEXT_PUBLIC_IMAGE_API_URL": "https://api.unsplash.com",
    "NEXT_PUBLIC_IMAGE_ACCESS_KEY": "<Unsplash Access Key>",
    "NEXT_PUBLIC_IMAGE_ID": "<사진 ID>"
  }
}
```

> Access Key는 [Unsplash Developers](https://unsplash.com/developers)에서 앱을 등록하면 발급됩니다.
> 키 없이 실행하면 배경 이미지 섹션(`NewLetterSection`)이 fetch 단계에서 예외를 던집니다.

### 2-2. 명령어

| 명령어            | 설명                  |
| ----------------- | --------------------- |
| `yarn dev`        | 개발 서버 (Turbopack) |
| `yarn build`      | 프로덕션 빌드         |
| `yarn start`      | 빌드 결과 실행        |
| `yarn test`       | 테스트 (watch 모드)   |
| `yarn test --run` | 테스트 1회 실행       |
| `yarn test:ui`    | Vitest UI             |
| `yarn lint`       | ESLint                |
| `yarn format`     | Prettier 전체 포맷    |

`dev` / `start` / `test`는 `env-cmd`를 거쳐 환경변수를 주입합니다.
`yarn vitest`로 직접 실행하면 `NEXT_PUBLIC_*` 값이 `undefined`가 되니 환경변수 생성 후 `yarn test`를 사용해 주세요.

---

## 🏗 3. 프로젝트 구조 및 설계

### 3-1. 폴더 구조

```
src/
├── app/
│   ├── layout.tsx                      폰트(Exo 2 / Montserrat), 메타데이터, 전역 스타일
│   ├── page.tsx                        세 섹션 조립
│   └── components/
│       ├── common/
│       │   └── atom/Card.tsx           합성 컴포넌트 (Card.Image / Title / Content)
│       └── home/
│           ├── ProfileSection.tsx      프로필 카드 — Server, Suspense로 카드만 스트리밍
│           ├── NewLetterSection.tsx    배경 이미지 섹션 — Server, Unsplash fetch
│           ├── NewsletterForm.tsx      구독 폼 — Client, useActionState
│           ├── PlaceSection.tsx        장소 섹션 셸 — Client
│           ├── PlaceProvider.tsx       지역·연도 상태와 필터링 규칙 (단일 지점)
│           ├── PlaceCategory.tsx       지역 / 연도 필터 UI
│           ├── PlaceCards.tsx          카드 가로 캐러셀, 빈 상태
│           └── tests/                  통합 테스트
├── data/
│   ├── places.ts                       장소 데이터, 지역·연도 목록과 타입
│   └── profiles.ts                     프로필 데이터
├── helper/
│   └── const/index.ts                  이메일 정규식, 문자열·상태 상수
├── styles/
│   └── globals.css                     거터 변수, _container / _bleed-x 등 공통 유틸
└── utils/
    ├── utils.ts                        cn, shuffleArray, getMatchState
    ├── handler.ts                      ssrImagefetch ('use cache')
    ├── test/setupTests.ts              jest-dom 전역 설정
    └── tests/                          단위 테스트
```

**경로 별칭** — `tsconfig.json`의 `paths`로 정의하고, 테스트에서는 Vite가 같은 값을 해석합니다.
`eslint-plugin-no-relative-import-paths`로 상대 경로 import를 막습니다.

| 별칭            | 경로                   |
| --------------- | ---------------------- |
| `~components/*` | `src/app/components/*` |
| `~data/*`       | `src/data/*`           |
| `~helper/*`     | `src/helper/*`         |
| `~lib/*`        | `src/utils/*`          |
| `~styles/*`     | `src/styles/*`         |
| `~static/*`     | `public/static/*`      |

### 3-2. 컴포넌트 분리 기준

재사용 횟수나 줄 수가 아니라 **"무엇을 알아야 하는가"** 를 기준으로 나눴습니다.

1. **상태를 가진 것과 그리는 것을 나눈다.** `PlaceProvider`는 상태와 필터 규칙만 알고 마크업을 모릅니다.
   `PlaceCategory`·`PlaceCards`는 마크업만 알고 필터 규칙을 모릅니다. 그래서 필터 조건이 바뀌어도
   고칠 파일이 하나입니다.
2. **클라이언트 경계는 필요한 가장 낮은 곳에 둔다.** 배경 이미지 섹션은 서버 컴포넌트로 두었습니다. 서버에서 fetch 이미지를 받고 변경이 없는 이미지이기 때문에 캐시 처리하였습니다.
   입력 상태가 필요한 `NewsletterForm`만 `'use client'`로 떼어냈습니다.
3. **재사용 가능한 공통 컴포넌트.** `Card`는 공통으롤 사용할 수 있는 합성 컴포넌트
   (`Card.Image` / `Card.Title` / `Card.Content`)이고, 도메인별 조합은 각 섹션이 책임집니다.

### 3-3. 렌더링 경계

```mermaid
flowchart TD
    P["app/page.tsx · Server"]

    P --> PS["ProfileSection · Server<br/>섹션 셸 · 제목은 정적"]
    P --> NS["NewLetterSection · Server<br/>Unsplash fetch ('use cache')"]
    P --> PL["PlaceSection · 'use client'"]

    PS -.->|스트리밍| SUS["Suspense"]
    SUS --> FB["ProfileCardPlaceholder<br/>높이 예약용 폴백"]
    SUS --> PC["ProfileCards<br/>connection() · 요청마다 순서 셔플"]

    NS --> NF["NewsletterForm · 'use client'<br/>useActionState"]

    PL --> PR["PlaceProvider<br/>region · years · 필터 결과"]
    PR --> FR["FilterRegion / FilterYear"]
    PR --> CARDS["PlaceCards"]
```

정적 셸(제목·레이아웃)은 즉시 내려가고, 요청마다 달라지는 **카드 순서만** 스트리밍됩니다.

### 3-4. 장소 필터 데이터 흐름

```mermaid
sequenceDiagram
    actor U as 사용자
    participant F as FilterRegion / FilterYear
    participant P as PlaceProvider
    participant C as PlaceCards

    U->>F: 지역 또는 연도 클릭
    F->>P: onClickRegion() / onClickYear()
    Note over P: filterPlaces(region, years)<br/>지역 일치 AND year <= 선택 상한
    P-->>F: region, years → aria-pressed 반영
    P-->>C: places (필터 결과)
    alt 결과 있음
        C-->>U: 카드 캐러셀
    else 결과 없음
        C-->>U: "No places found" 빈 상태
    end
```

---

## 💡 4. 핵심 기능 구현 상세

### 4.1. 프로필 섹션 — 요청마다 다른 순서를 부분 스트리밍

카드 순서를 요청마다 섞기 위해 `connection()`을 호출하므로 이 부분은 프리렌더 대상에서 빠집니다.
다만 **동적인 것은 순서뿐**이라, 섹션 전체를 동적으로 만들지 않고 카드 목록만 `Suspense`에 넣었습니다.
`Suspense`는 DOM 노드를 만들지 않아 그리드 컨테이너를 정적 셸에 남겨둘 수 있습니다.

### 4.2. 장소 필터 — 두 조건의 교집합

지역과 연도를 **함께** 적용하는 지점이 `filterPlaces` 하나뿐입니다. 규칙이 여러 핸들러에 복제되면
한쪽만 고쳤을 때 조건이 어긋나기 때문입니다. 두 가지 규칙을 명시적으로 두었습니다.

- `All`은 실제 지역 값이 아니라 **"지역 조건 없음"** 이므로 지역 비교에서 제외합니다.
- 연도는 슬라이더 성격상 **상한만** 있고 하한은 없습니다. (`1300` 선택 = 1300년 이하 전부)

모바일 터치 영역은 버튼에 패딩을 주는 대신 투명한 `::after`를 덮어 44px를 확보했습니다.
패딩을 주면 `rounded-full` 배경까지 같이 커져 시안과 달라지는데, 가상 요소는 이벤트 타깃이
되지 않아 클릭 동작에 영향이 없습니다.

### 4.3. 뉴스레터 폼 — 메시지를 "언제" 보여줄지의 문제

검증 자체보다 **노출 타이밍**이 핵심이었습니다.

- **성공은 즉시, 오류는 `blur` 이후에만** 반영합니다. 타이핑 중에 빨간 테두리가 뜨면
  아직 다 입력하지 않은 사용자를 틀렸다고 하는 셈입니다.
- 제출 오류는 **그 주소에만** 유효합니다. 한 글자라도 고치면 메시지를 내립니다.
- 메시지 영역은 항상 높이(`h-[20px]`)를 확보해 메시지 등장 시 레이아웃이 밀리지 않게 했습니다.
- 접근성: `aria-invalid`, `aria-describedby`, `aria-live="polite"`로 스크린 리더에 상태를 전달합니다.

---

## 🧪 5. 테스트

```bash
yarn test --run   # 4개 파일, 43개 테스트 통과
```

| 대상                      | 방법                      |
| ------------------------- | ------------------------- |
| 공통 유틸 함수            | 단위 테스트               |
| 상태·로직을 가진 컴포넌트 | 사용자 관점의 통합 테스트 |
| UI만 그리는 컴포넌트      | 테스트하지 않음           |

- 쿼리는 `getByRole` > `getByLabelText` > `getByText` 순으로 쓰고, `getByTestId`는 쓰지 않았습니다.
  사용자가 인지하는 수단으로 조회해야 내부 구현을 바꿔도 테스트가 깨지지 않습니다.
- 기대값을 하드코딩하는 대신 데이터 모듈에서 도출합니다.
  (`titlesMatching((place) => place.year <= 1700)`) 데이터가 바뀌어도 **"규칙을 검증한다"** 는 의도가 남습니다.
- 난수(`Math.random`)와 타이머는 고정한 뒤 단언하고, 스텁 없이도 성립하는 불변식
  (원본 배열 미변형, 원소 보존)을 함께 검증했습니다.

작성 규칙은 [.claude/rules/test.md](.claude/rules/test.md)에 정리했습니다.

---

## 🔥 6. 어려웠던 점 및 해결 과정

### 6.1. 카드 순서를 섞자 프리렌더 단계에서 막힘

- **문제:** `Math.random()`으로 프로필 카드 순서를 섞자 에러가 났습니다. 처음에는 서버가 내려준
  순서와 클라이언트가 계산한 순서가 달라서 생긴 불일치로 봤습니다.
- **원인:** 하이드레이션 이전, **프리렌더 단계에서 Next.js가 차단한 것**이었습니다.
  `cacheComponents: true`에서 Next.js는 정적 셸을 미리 렌더하는데, 그 시점의
  `Math.random()` 값은 HTML에 박혀 **모든 요청이 같은 순서를 공유합니다.**
  이 값이 캐시해도 되는 값인지 요청마다 새로 만들어야 하는 값인지는 Next.js가 알 수 없으므로,
  **둘 중 하나를 선언하기 전까지 에러로 막습니다.**
  (`'use cache'`로 감싸면 "공유해도 된다"는 선언이 되어 그대로 통과합니다.)
- **처음 시도(실패):** 섹션 전체를 `Suspense`로 감쌌지만 해결되지 않았습니다.
  **`Suspense`는 로딩 경계를 만들 뿐 프리렌더 자체를 막지 못하기 때문입니다.**
  경계를 아무리 넓게 잡아도 그 안의 컴포넌트는 여전히 프리렌더 대상입니다.
- **해결:** `await connection()`을 추가해 **이 컴포넌트를 프리렌더에서 제외**하고 요청이 들어온 뒤
  렌더되도록 바꿨습니다. Next.js는 이 선언을 보고 해당 컴포넌트를 정적 HTML에서 빼고,
  가장 가까운 `Suspense` 폴백을 대신 넣어 둡니다.

이 과정에서 **경계도 다시 잡았습니다.** 동적인 것은 카드 '순서'뿐이므로 `connection()`을 호출하는
`ProfileCards`만 `Suspense` 안에 두고, 섹션 껍데기와 제목은 정적 셸에 남겼습니다.
`Suspense`를 걷어낸 것이 아니라 **역할을 나눈 것**입니다.
폴백 역시 프리렌더 셸에 들어가므로 셔플 없이 원본 순서를 쓰고, 높이는 매직 넘버 대신
실제 카드와 같은 타이포그래피에 `visibility: hidden`을 걸어 예약하도록 바꿨습니다.
같은 폰트·크기·행간이라 같은 줄 수로 줄바꿈되므로, 모든 브레이크포인트에서 높이가 자동으로 맞습니다.

### 6.2. 같은 주소를 다시 구독하면 완료 안내가 뜨지 않음

- **문제:** 구독 완료 메시지는 2초 뒤 사라져야 하고, 같은 주소를 다시 제출하면 다시 떠야 합니다.
  그런데 "메시지를 내렸는가"를 불리언으로 관리하니 같은 주소 재제출 때 안내가 뜨지 않았습니다.
- **원인:** 제출 결과값만 비교해서는 **"같은 결과를 다시 받은 것"** 과
  **"이미 내린 그 결과"** 를 구분할 수 없었습니다.
- **해결:** `useActionState`의 `state`가 제출마다 **새 객체**라는 점을 이용해, 값이 아니라
  **객체 참조**를 비교했습니다. 이미 내린 결과를 `dismissedResult`에 담아두고
  `state !== dismissedResult`로 판정하니, 같은 주소를 다시 구독해도 다른 객체라 안내가 다시 뜹니다.
  이펙트는 안내를 **내리는 쪽만** 맡습니다. 띄우는 쪽까지 이펙트가 맡으면 제출마다 연쇄 렌더가 납니다.

### 6.3. 테스트 단일 실행이 끝나지 않음

- **문제:** `vitest run`이 테스트를 모두 통과한 뒤에도 프로세스가 종료되지 않았습니다.
- **원인:** 개발 중 피드백용으로 넣은 `@nabla/vite-plugin-eslint`가 린트 워커를 비동기로 띄우고
  종료 시 정리하지 않아, 열린 핸들이 남았습니다.
- **해결:** `process.argv`와 `CI` 환경변수로 단일 실행을 판별해 **watch 세션에서만 플러그인을
  적용**하도록 했습니다. CI 게이트는 `yarn lint`가 따로 담당하므로 검증 공백은 없습니다.

---

## 📐 코드 컨벤션

- ESLint + Prettier, 커밋 전 `lint-staged`로 변경 파일만 검사합니다.
- 커밋 메시지는 Conventional Commits를 따르고 `commitlint`로 검사합니다.
  (`feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `init` 등)
- 상대 경로 import 대신 경로 별칭을 사용합니다.
- 주석은 코드만 봐서는 알 수 없는 것에만 답니다. (기대값을 그렇게 정한 이유, 의도적으로 고정한 제약)
