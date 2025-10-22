const resolve = require("@rollup/plugin-node-resolve");
const commonjs = require("@rollup/plugin-commonjs");
const babel = require("@rollup/plugin-babel").default;

module.exports = {
  input: "src/index.js",
  output: [
    { file: "dist/index.js", format: "cjs", sourcemap: true },
    { file: "dist/index.esm.js", format: "esm", sourcemap: true }
  ],
  plugins: [
    resolve({
      extensions: [".js", ".jsx", ".json"],
      preferBuiltins: false
    }),
    commonjs(),
    babel({
      babelHelpers: "bundled",
      presets: ["@babel/preset-env", "@babel/preset-react"],
      exclude: "node_modules/**"
    })
  ],
  external: (id) => {
    return id === 'react' || id === 'react-dom' || id.startsWith('react/');
  }
};
