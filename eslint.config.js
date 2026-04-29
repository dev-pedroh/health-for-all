import js from "@eslint/js";
import tailwindcss from "@tailwindcss/vite";
import eslintConfigPrettier from "eslint-config-prettier";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist", "build", "node_modules"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      eslintConfigPrettier,
      "plugin:tailwindcss/recommended",
    ],
    languageOptions: {
      ecmaVersion: 2020,
      parser: tseslint.parser,
      sourceType: "module",
      globals: {
        ...globals.browser,
        React: true,
        JSX: true,
      },
    },
    plugins: {
      "@typescript-eslint": tseslint.plugin,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      tailwindcss,
    },
    settings: {
      react: {
        version: "detect",
      },
    },
    rules: {
      // Boas práticas gerais
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-debugger": "error",

      // TypeScript
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/no-explicit-any": "warn",

      // React Hooks
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // React Refresh (Vite)
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],

      "no-duplicate-imports": "off",
      "@typescript-eslint/no-duplicate-imports": "off",

      // TailwindCSS – regras específicas
      "tailwindcss/classnames-order": "warn", // ordenar classes
      "tailwindcss/no-custom-classname": "error", // não usar classe personalizada inválida
      "tailwindcss/enforces-shorthand": "warn", // usar shorthand onde possível
      "tailwindcss/no-arbitrary-value": "warn", // evitar valores arbitrários desnecessários
    },
  },
]);
