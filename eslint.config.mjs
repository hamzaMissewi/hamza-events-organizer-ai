// // import { defineConfig, globalIgnores } from "eslint/config";
// // import nextVitals from "eslint-config-next/core-web-vitals";
// import { defineConfig } from "eslint/config";
// import js from "@eslint/js";
// import nextPlugin from "eslint-plugin-next";

// const eslintConfig = defineConfig([
//   js.configs.recommended,
//   {
//     files: ["**/*.{js,jsx,ts,tsx}"],
//     plugins: {
//       "@next/next": nextPlugin,
//     },
//     rules: {
//       ...nextPlugin.configs.recommended.rules,
//       ...nextPlugin.configs["core-web-vitals"].rules,
//     },
//     settings: {
//       next: {
//         rootDir: ".",
//       },
//     },
//   },
//   {
//     files: ["**/*.js"],
//     languageOptions: {
//       sourceType: "module",
//       ecmaVersion: 2022,
//       globals: {
//         console: "readonly",
//         process: "readonly",
//         Buffer: "readonly",
//         __dirname: "readonly",
//         __filename: "readonly",
//         module: "readonly",
//         require: "readonly",
//         exports: "readonly",
//         global: "readonly",
//         window: "readonly",
//         document: "readonly",
//         navigator: "readonly",
//         localStorage: "readonly",
//         sessionStorage: "readonly",
//         fetch: "readonly",
//         setTimeout: "readonly",
//         clearTimeout: "readonly",
//         setInterval: "readonly",
//         clearInterval: "readonly",
//       },
//     },
//   },
//   {
//     ignores: [
//       ".next/**",
//       "out/**",
//       "build/**",
//       "next-env.d.ts",
//       "node_modules/**",
//       "dist/**",
//       "*.config.js",
//       "*.config.mjs",
//     ],
//   },
// ]);

// export default eslintConfig;
