import tseslint from "@typescript-eslint/eslint-plugin";
import tsparser from "@typescript-eslint/parser";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import importPlugin from "eslint-plugin-import";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";
import storybook from "eslint-plugin-storybook";

// eslint.config.js

import { defineConfig } from "eslint/config";
import ts from "typescript";

export default defineConfig([
  {
    // extends: [
    //   "eslint:recommended",
    //   "@typescript-eslint/recommended",
    //   "react/recommended",
    //   "react-hooks/recommended",
    // ],
    files: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      "@typescript-eslint": tseslint,
      react,
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
      import: importPlugin,
      "import/resolver": {
        typescript: {
          project: "./tsconfig.json",
        },
      },
      prettier: prettierPlugin,
    },
    rules: {
      /* ---------------------------------- */
      /* Base recommended rules            */
      /* ---------------------------------- */
      ...tseslint.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,

      /* ---------------------------------- */
      /* Prettier                           */
      /* ---------------------------------- */
      ...prettierConfig.rules,
      "prettier/prettier": "error",

      /* ---------------------------------- */
      /* Project rules                      */
      /* ---------------------------------- */
      "react/react-in-jsx-scope": "off",
      // TypeScript already validates props; this rule can't see TS types.
      "react/prop-types": "off",
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/explicit-function-return-type": "off",

      "import/order": [
        "warn",
        {
          groups: ["builtin", "external", "internal", "parent", "sibling"],
          "newlines-between": "always",
        },
      ],

      "no-console": "warn",
    },
    settings: {
      react: { version: "detect" },
      "import/resolver": { typescript: {} },
    },
  },
  ...storybook.configs["flat/recommended"],
  {
    ignores: ["dist/**", "node_modules/**"],
  },
]);
