import MiniCssExtractPlugin from "mini-css-extract-plugin";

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
    },
  },
];
