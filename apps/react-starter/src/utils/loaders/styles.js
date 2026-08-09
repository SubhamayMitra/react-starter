import path from "path";
import { fileURLToPath } from "url";

import MiniCssExtractPlugin from "mini-css-extract-plugin";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// src/utils/loaders -> src/
const srcPath = path.resolve(__dirname, "..", "..");
// src/utils/loaders -> apps/react-starter/src/utils/loaders -> monorepo root
// -> node_modules (npm workspaces symlinks nova-ui there), so
// `@use "nova-ui/src/tokens"` resolves explicitly to the NovaUI package.
const rootNodeModulesPath = path.resolve(
  __dirname,
  "..",
  "..",
  "..",
  "..",
  "..",
  "node_modules",
);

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
        // Lets any .module.scss do `@use "styles/whatever"` (this app's own
        // src) or `@use "nova-ui/src/tokens" as tokens;` (NovaUI's design
        // tokens/mixins), regardless of nesting depth, instead of relative
        // `../../../` paths.
        loadPaths: [srcPath, rootNodeModulesPath],
      },
    },
  },
];
