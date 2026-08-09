import path from "path";
import { fileURLToPath } from "url";

import type { StorybookConfig } from "@storybook/react-webpack5";

import { getStyleLoaders } from "../src/utils/loaders/styles.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: [
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-webpack5-compiler-babel",
  ],
  framework: {
    name: "@storybook/react-webpack5",
    options: {},
  },
  typescript: {
    reactDocgen: "react-docgen-typescript",
  },
  webpackFinal: async (webpackConfig) => {
    webpackConfig.resolve ??= {};
    webpackConfig.resolve.alias = {
      ...webpackConfig.resolve.alias,
      "@": path.resolve(__dirname, "../src"),
    };
    webpackConfig.resolve.extensions = [
      ...(webpackConfig.resolve.extensions ?? []),
      ".ts",
      ".tsx",
    ];

    webpackConfig.module ??= { rules: [] };
    webpackConfig.module.rules ??= [];
    // Reuse the app's own style pipeline (SCSS Modules + design tokens) so
    // components render in Storybook exactly as they do in the real app.
    webpackConfig.module.rules.push(
      {
        test: /\.module\.scss$/,
        use: getStyleLoaders(false, true),
      },
      {
        test: /\.scss$/,
        exclude: /\.module\.scss$/,
        use: getStyleLoaders(false, false),
      },
    );

    return webpackConfig;
  },
};

export default config;
