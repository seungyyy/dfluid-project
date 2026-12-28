# 테스트 작성 규칙

## 1. 파일 위치와 이름

테스트 파일은 **대상 파일이 있는 경로에 `tests/` 폴더를 만들어** 그 안에 둔다.
파일명은 **대상과 동일한 이름 + `.spec.ts` / `.spec.tsx`** 로 한다.

```
src/utils/utils.ts                      → src/utils/tests/utils.spec.ts
src/app/components/home/PlaceSection.tsx → src/app/components/home/tests/PlaceSection.spec.tsx
```

## 2. 무엇을 테스트하고 무엇을 하지 않는가

| 대상                                | 방법                                            |
| ----------------------------------- | ----------------------------------------------- |
| 공통 유틸 함수                      | **단위 테스트**                                 |
| 상태·로직을 가진 컴포넌트           | **통합 테스트**                                 |
| 간단한 로직만 처리하는 컴포넌트     | 상위 컴포넌트의 **통합 테스트에서** 함께 검증   |
| 상태·로직 없이 UI만 그리는 컴포넌트 | 테스트하지 않음 — **스토리북** 같은 도구로 검증 |

공통 유틸을 단위 테스트하는 이유:

- 다른 모듈에 대한 의존성이 없어 독립적으로 검증할 수 있다
- 여러 곳에서 쓰이므로 검증으로 안정성을 높이는 효과가 크다

### 작성하지 않을 것

- 단순 UI 렌더링 확인, 타입 확인 같은 자명한 검증
- 커버리지 100%를 목표로 한 채우기식 테스트

**의미 있는 테스트를 작성한다.** 깨졌을 때 실제 결함을 알려주는 테스트만 남긴다.

## 3. 테스트 구조

### 한 테스트에 한 동작

하나의 `it`에서는 하나의 동작만 검증하고, 디스크립션에 그 동작을 명확히 적는다.

### AAA 패턴

**Arrange(준비) → Act(실행) → Assert(검증)** 세 단계로 나눠 가독성과 구조를 개선한다.

단, **단계를 주석으로 적지 않는다.** `// ARRANGE` 같은 주석은 코드를 읽으면 알 수 있는
내용을 반복할 뿐이다. 대신 **빈 줄로 단계를 구분한다.**

```ts
it('3자 미만 이메일은 에러 메시지를 반환한다', async () => {
  const formData = createFormData('ab');

  const result = await updatEmail(initialState, formData);

  expect(result.error).toBe('email must be at least three characters long');
});
```

주석은 코드만 봐서는 알 수 없는 것에만 쓴다. (기대값을 그렇게 정한 이유, 의도적으로
고정한 제약 등)

### Setup / Teardown

반복 작업은 `beforeEach` / `afterEach`로 관리한다. 테스트마다 별도 스코프로 동작하므로
독립적인 테스트를 구성하는 데 도움이 된다.

**전역 변수를 쓴 조건 분기는 지양한다.** 테스트 간 독립성이 깨져 신뢰도가 떨어진다.

```ts
describe('debounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });
});
```

`vi.spyOn`으로 만든 스파이는 `vitest.config.mts`의 `restoreMocks` 옵션이 자동 복원하므로
별도 `afterEach`가 필요 없다. 다만 **fake timer는 자동 복원 대상이 아니므로**
`vi.useRealTimers()`를 직접 호출해야 한다.

## 4. 단위 테스트

### 비결정적 요소는 통제 가능한 것으로 바꾼다

타이머는 `vi.useFakeTimers()`로, 난수는 `vi.spyOn(Math, 'random')`으로 고정한 뒤 단언한다.

```ts
it('Math.random이 항상 0이면 매 회차 0번 인덱스와 교환한 순서를 반환한다', () => {
  vi.spyOn(Math, 'random').mockReturnValue(0);

  const result = shuffleArray([1, 2, 3, 4]);

  expect(result).toEqual([2, 3, 4, 1]);
});
```

스텁 없이도 성립하는 **불변식**을 함께 검증하면 더 견고하다.
(원본 배열 미변형, 원소 보존 등)

### Spy 함수

함수의 호출 여부, 인자, 반환값을 저장해 콜백이나 이벤트 핸들러가 올바르게
호출되었는지 검증한다. `toHaveBeenCalled`, `toHaveBeenCalledWith` 매처를 쓴다.

```ts
const spy = vi.fn();
debounce(spy, 300)();
vi.advanceTimersByTime(300);

expect(spy).toHaveBeenCalledTimes(1);
```

### 엣지 케이스

인자를 넘기지 않은 경우, 빈 값인 경우 등을 별도 `it`으로 분리한다.

## 5. 컴포넌트 테스트 (React Testing Library)

UI 컴포넌트는 **사용자가 사용하는 방식으로** 테스트한다. 사용자가 앱을 쓰는 방식과
테스트 방식이 유사할수록 신뢰도가 올라간다. 인터페이스 기반으로 작성하면
내부 구현에 종속되지 않는 견고한 테스트가 된다.

Node.js에는 브라우저 DOM이 없으므로 **JSDOM**이 가상 DOM 환경을 제공해
컴포넌트 렌더링과 테스트를 가능하게 한다.

### render 사용법

`render`는 `@testing-library/react`에서 **named import로 직접 가져온다.**
별도의 render 래퍼 모듈을 만들어 default export 하지 않는다.

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Fetch from './fetch';

it('인사말을 불러와 노출한다', async () => {
  render(<Fetch url="/greeting" />);

  await userEvent.click(screen.getByText('Load Greeting'));
  await screen.findByRole('heading');

  expect(screen.getByRole('heading')).toHaveTextContent('hello there');
  expect(screen.getByRole('button')).toBeDisabled();
});
```

- `render(ui)`의 반환값을 구조분해하기보다 `screen`으로 조회한다.
  `screen`은 `document.body` 전체를 대상으로 하므로 쿼리 대상이 분명하다.
- 범위를 좁혀야 하면 `within(element)`을 쓴다. (예: 카드 목록 안의 제목만 조회)
- 상호작용은 `userEvent`를 직접 호출하고 **`await`를 빠뜨리지 않는다.**
- `@testing-library/jest-dom`은 `src/utils/test/setupTests.ts`에서 전역으로 불러오므로
  테스트 파일마다 다시 import 하지 않는다.
- 타이머 조작과 상호작용은 같은 테스트에 섞지 않는다.
  섞으려면 `userEvent.setup({ advanceTimers })`로 세션을 만들어야 한다.

### 쿼리 우선순위

사용자가 실제로 인지하는 수단일수록 우선순위가 높다.

1. `getByRole` (+ `name` 옵션)
2. `getByLabelText`
3. `getByPlaceholderText`
4. `getByText`
5. `getByTestId` — **가장 낮다.** 사용자가 쓰지 않는 값이므로 최후의 수단으로만 쓴다

- 비동기로 나타나는 요소는 `findBy*`로 기다린다. `getBy*`를 `waitFor`로 감싸지 않는다.
- 요소의 부재를 검증할 때만 `queryBy*`를 쓴다. (`expect(...).not.toBeInTheDocument()`)

### 기대값은 데이터에서 도출한다

문자열을 하드코딩하는 대신 데이터 모듈에서 기대값을 만들면,
데이터가 바뀌어도 "규칙을 검증한다"는 의도가 유지된다.

```ts
expect(renderedTitles()).toEqual(titlesMatching((place) => place.year <= 1700));
```

## 6. 이 프로젝트의 환경

### 실행

테스트는 **`yarn test`로 실행한다.** `env-cmd`를 거치므로 환경변수가 주입된다.
`yarn vitest`로 직접 실행하면 `NEXT_PUBLIC_*` 값이 `undefined`가 된다.
단, 테스트 자체는 환경변수 값에 의존하지 않도록 작성한다.

### 모듈 모킹

데이터 모듈을 교체할 때는 `vi.mock`과 `vi.importActual`을 함께 쓴다.

```ts
vi.mock('~data/places', async () => {
  const actual = await vi.importActual<typeof import('~data/places')>('~data/places');

  return { ...actual, places: [/* 테스트용 데이터 */] };
});
```

### Server Component 제약

`next/server`의 `connection()`은 요청 스코프 밖에서 호출하면 예외를 던진다.
이를 쓰는 async Server Component는 단위 테스트 대상에서 제외하고,
필요하면 내부의 순수 로직을 분리해 그 함수만 검증한다.
