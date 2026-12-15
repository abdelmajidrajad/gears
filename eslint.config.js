import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Agent worktrees contain generated .next build chunks — never lint those.
    ".kilo/worktrees/**",
  ]),
  {
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "JSXAttribute[name.name='className'][value.type='Literal'][value.value=/(?:^|\\s)text-\\[\\d+(?:\\.\\d+)?(?:px|rem)\\]/]",
          message:
            "Use M3 type roles (md-typescale-*) instead of arbitrary sizes",
        },
        {
          selector:
            "JSXAttribute[name.name='style'][value.type='ObjectExpression'] > Property[key.type='Identifier'][key.name='fontSize']",
          message:
            "Use CSS custom properties or Tailwind text-* utilities instead of inline fontSize",
        },
      ],
    },
  },
]);

export default eslintConfig;