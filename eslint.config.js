import tseslint from "@typescript-eslint/eslint-plugin";
import tsparser from "@typescript-eslint/parser";
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import importPlugin from 'eslint-plugin-import';
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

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
      react: { version: "detect" },
      "react-hooks": reactHooks,
      import: importPlugin,
      "import/resolver": {
    typescript: {
      project: "./tsconfig.json"
    }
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

      /* ---------------------------------- */
      /* Prettier                           */
      /* ---------------------------------- */
      ...prettierConfig.rules,
      "prettier/prettier": "error",

      /* ---------------------------------- */
      /* Project rules                      */
      /* ---------------------------------- */
      "react/react-in-jsx-scope": "off",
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
      semi: ["error", "always"],
      quotes: ["error", "double"],
    },
    settings: {
      react: { version: "detect" },
      "import/resolver": { typescript: {} },
    },
  },
  {
    ignores: ["dist/**", "node_modules/**"],
  },
]);
