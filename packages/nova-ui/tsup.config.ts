import path from "path";
import { fileURLToPath } from "url";

import { defineConfig } from "tsup";
import { sassPlugin, postcssModules } from "esbuild-sass-plugin";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const modulesTransform = postcssModules({
  generateScopedName: "novaui-[local]-[hash:base64:5]",
});

export default defineConfig({
  entry: ["src/index.ts"],
  // esm and cjs are built as two separate sequential invocations (see the
  // "build" script in package.json) rather than in one multi-format run:
  // tsup builds formats concurrently, and both formats emit the same
  // dist/index.css path, which races and can corrupt the file when built
  // together.
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom"],
  esbuildPlugins: [
    sassPlugin({
      filter: /\.scss$/,
      loadPaths: [path.resolve(__dirname, "src")],
      // .module.scss goes through postcss-modules for scoped class names;
      // plain .scss (theme.scss) is emitted as-is.
      transform: async (source, dirname, filePath) => {
        if (filePath.endsWith(".module.scss")) {
          return modulesTransform(source, dirname, filePath);
        }
        return { contents: source, loader: "css" };
      },
    }),
  ],
});
