import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import globals from "globals";

export default defineConfig([
  ...nextVitals,

  // The desktop app is Vite + React, not Next.js.
  {
    files: ["apps/desktop/**/*.{js,jsx}"],
    languageOptions: { globals: globals.browser },
    settings: { next: { rootDir: "apps/desktop" } },
    rules: {
      "@next/next/no-img-element": "off",
      "@next/next/no-html-link-for-pages": "off",
    },
  },

  // Node scripts and config files.
  {
    files: ["packages/content/scripts/**/*.mjs", "*.config.{js,mjs}", "apps/desktop/vite.config.js"],
    languageOptions: { globals: globals.node },
  },

  // Must stay last: turns off rules that conflict with Prettier.
  prettier,

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "apps/desktop/dist/**",
    "apps/desktop/src-tauri/**",
    ".playwright-mcp/**",
  ]),
]);
