import { merge } from 'webpack-merge';
// const ReactRefreshPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
// const Dotenv = require('dotenv-webpack');
import baseConfig from './webpack.config.js';
import { getStyleLoaders } from "./src/utils/loaders/styles.js";

export default merge(baseConfig, {
  mode: 'development',
  devtool: 'eval-source-map',
  devServer: {
    static: "./dist",
    hot: true,
    historyApiFallback: true,
    port: 3000,
    open: true,
    // contentBase: path.join(__dirname, "dist"),
    // compress: true,
  },
  module: {
    rules: [
      {
        test: /\.module\.scss$/,
        use: getStyleLoaders(false, true),
      },
      {
        test: /\.scss$/,
        exclude: /\.module\.scss$/,
        use: getStyleLoaders(false, false),
      },
      {
        test: /\.css$/,
        use: getStyleLoaders(false, false),
      },
    ],
  },
  plugins: [
    // new ReactRefreshPlugin(),
    // new Dotenv({ path: '.env.development' }),
  ],
});
