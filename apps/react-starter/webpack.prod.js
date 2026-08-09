import { merge } from "webpack-merge";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import TerserPlugin from "terser-webpack-plugin";
import CssMinimizerPlugin from "css-minimizer-webpack-plugin";
import Dotenv from "dotenv-webpack";

import baseConfig from "./webpack.config.js";
import { getStyleLoaders } from "./src/utils/loaders/styles.js";

export default merge(baseConfig, {
  mode: "production",
  devtool: "source-map",
  module: {
    rules: [
      {
        test: /\.module\.scss$/,
        use: getStyleLoaders(true, true),
      },
      {
        test: /\.scss$/,
        exclude: /\.module\.scss$/,
        use: getStyleLoaders(true, false),
      },
      {
        test: /\.css$/,
        use: getStyleLoaders(true, false),
      },
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: "styles/[name].[contenthash].css",
      chunkFilename: "styles/[id].[contenthash].css",
    }),
    new Dotenv({ path: "./.env", systemvars: true }),
  ],
  optimization: {
    minimize: true,
    minimizer: [new CssMinimizerPlugin(), new TerserPlugin()],
    splitChunks: { chunks: "all" },
    runtimeChunk: "single",
  },
});
