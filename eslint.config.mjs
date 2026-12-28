import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import reactRefresh from 'eslint-plugin-react-refresh';
import testingLibrary from 'eslint-plugin-testing-library';
import typescriptParser from '@typescript-eslint/parser';
import vitest from '@vitest/eslint-plugin';
import importPlugin from 'eslint-plugin-import';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettierRecommended,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'dist/**',
    '.yarn/**',
    '.husky/**',
    'node_modules/**'
  ]),
  {
    settings: {
      react: {
        // 기본값 'detect'는 React를 불러와 버전을 확인하므로 직접 명시. React 라이브러리 전체를 불러오므로 린트 과정에서 속도가 느려질 수 있음.
        // React를 업그레이드하면 함께 수정 필요.
        version: '19.3.1'
      }
    }
  },
  // Additional plugins and rules for TypeScript files
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      import: importPlugin
    },
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
          tsx: true
        }
      }
    },
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true
        },
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx']
        }
      }
    },
    rules: {
      'react/prop-types': 'off',
      'react-hooks/exhaustive-deps': 'error',

      // TypeScript rules
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          ignoreRestSiblings: true
        }
      ],
      '@typescript-eslint/no-empty-object-type': ['error', { allowInterfaces: 'always' }],
      // General rules
      'prefer-const': 'error',

      // Import rules
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
          jsx: 'never',
          ts: 'never',
          tsx: 'never'
        }
      ],
      'import/prefer-default-export': 'off',
      'import/no-unresolved': 'off', // TypeScript handles this
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true
          }
        }
      ]
    }
  },
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      // 이미지에 유의미한 대체 텍스트가 있는지 체크 (next/image의 Image 포함)
      'jsx-a11y/alt-text': ['warn', { elements: ['img'], img: ['Image'] }],
      // 유효한 aria-* 속성만 사용
      'jsx-a11y/aria-props': 'warn',
      // 유효한 aria-* 상태/값만 사용
      'jsx-a11y/aria-proptypes': 'warn',
      // DOM에서 지원되는 role, ARIA만 사용
      'jsx-a11y/aria-unsupported-elements': 'warn',
      // 필수 ARIA 속성이 빠져있는지 체크
      'jsx-a11y/role-has-required-aria-props': 'warn',
      // ARIA 속성은 지원되는 role에서만 사용
      'jsx-a11y/role-supports-aria-props': 'warn',
      // DOM에 정의되지 않은 속성을 사용했는지 체크 (emotion css 속성 등 예외 케이스가 있으므로 기본은 off)
      'react/no-unknown-property': 'off',
      // 정의한 props 중에 빠진게 있는지 체크 (NextPage 등 일부 추상화 컴포넌트에서 복잡해지므로 기본은 off)
      'react/prop-types': 'off'
    }
  },
  // Additional plugins and rules for JavaScript files
  {
    files: ['**/*.{js,jsx}'],
    plugins: {
      import: importPlugin
    },
    rules: {
      'react/jsx-filename-extension': ['error', { extensions: ['.jsx'] }],
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
          jsx: 'never'
        }
      ],
      'import/prefer-default-export': 'off'
    }
  },
  {
    files: ['**/*.{jsx,tsx}'],
    plugins: {
      'react-refresh': reactRefresh
    },
    rules: {
      'react-refresh/only-export-components': [
        'warn',
        {
          allowConstantExport: true,
          // 0.4.6에는 next 프리셋이 없어 Next.js가 사용하는 export 이름을 직접 허용
          allowExportNames: [
            'dynamic',
            'dynamicParams',
            'revalidate',
            'fetchCache',
            'runtime',
            'preferredRegion',
            'maxDuration',
            'metadata',
            'generateMetadata',
            'viewport',
            'generateViewport',
            'generateImageMetadata',
            'generateSitemaps',
            'generateStaticParams',
            'instant',
            'contentType',
            'size'
          ]
        }
      ]
    }
  },
  // react-refresh 블록보다 뒤에 있어야 테스트 파일에서 off가 적용됩니다.
  {
    files: ['**/__tests__/**/*.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)'],
    extends: [testingLibrary.configs['flat/react'], vitest.configs.recommended],
    rules: {
      'react-refresh/only-export-components': 'off',
      // 이 프로젝트는 typed linting(parserOptions.project)을 쓰지 않는데
      // valid-title은 타입 정보를 요구해 크래시한다. 켜려면 테스트 파일에 projectService가 필요하다.
      'vitest/valid-title': 'off',
      'vitest/expect-expect': 'warn',
      'vitest/no-identical-title': 'error'
    }
  }
]);

export default eslintConfig;
