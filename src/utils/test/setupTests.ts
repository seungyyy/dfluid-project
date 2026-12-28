import '@testing-library/jest-dom/vitest';

import { vi } from 'vitest';

// jsdom은 matchMedia를 구현하지 않는다. 반응형 분기를 쓰는 컴포넌트가 터지지 않도록 최소 구현을 주입한다.
// https://github.com/vitest-dev/vitest/issues/821
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn()
  }))
});
