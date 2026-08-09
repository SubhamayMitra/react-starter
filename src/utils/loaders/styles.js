import path from "path";
import { fileURLToPath } from "url";

import MiniCssExtractPlugin from "mini-css-extract-plugin";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// src/utils/loaders -> src/
const srcPath = path.resolve(__dirname, "..", "..");

export const getStyleLoaders = (isProd, isModule = false) => [
  isProd ? MiniCssExtractPlugin.loader : "style-loader",
  {
    loader: "css-loader",
    options: {
      modules: isModule
        ? {
            localIdentName: isProd
              ? "[hash:base64:6]"
              : "[path][name]__[local]",
            // Keep the classic `import styles from "./X.module.scss"`
            // default-export shape instead of css-loader's newer per-class
            // named exports.
            namedExport: false,
          }
        : false,
      sourceMap: !isProd,
      importLoaders: 2,
    },
  },
  {
    loader: "postcss-loader",
    options: {
      sourceMap: !isProd,
    },
  },
  {
    loader: "sass-loader",
    options: {
      sourceMap: !isProd,
      sassOptions: {
        // Lets any .module.scss do `@use "styles/tokens" as tokens;`
        // regardless of nesting depth, instead of relative `../../../` paths.
        loadPaths: [srcPath],
      },
    },
  },
];
