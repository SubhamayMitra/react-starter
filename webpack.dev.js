import { merge } from 'webpack-merge';
// const ReactRefreshPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
// const Dotenv = require('dotenv-webpack');
import baseConfig from './webpack.config.js';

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
  plugins: [
    // new ReactRefreshPlugin(),
    // new Dotenv({ path: '.env.development' }),
  ],
});
