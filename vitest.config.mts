import eslintPlugin from '@nabla/vite-plugin-eslint';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// eslintPlugin은 린트 워커를 비동기로 띄우고 종료 시 정리하지 않아,
// `vitest run`에 10초 close 타임아웃을 붙인다. watch 세션에서만 사용한다.
// CI 게이트는 계속 `yarn lint`가 담당한다.
const isSingleRun =
  process.argv.includes('run') || process.argv.includes('--run') || Boolean(process.env.CI);

export default defineConfig({
  plugins: [react(), ...(isSingleRun ? [] : [eslintPlugin()])],
  resolve: {
    // tsconfig.json의 paths(~lib/*, ~components/* 등)를 그대로 해석한다.
    // Vite 8 네이티브 기능이라 vite-tsconfig-paths 플러그인이 필요 없다.
    tsconfigPaths: true
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/utils/test/setupTests.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    exclude: ['node_modules/**', '.next/**', 'dist/**', '.yarn/**'],
    // 테스트 간 mock 상태가 새지 않도록 한다
    clearMocks: true,
    restoreMocks: true
  }
});
