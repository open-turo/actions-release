import openTuroTypescriptConfig from "@open-turo/eslint-config-typescript";

// eslint-disable-next-line import/no-default-export
export default [
  ...openTuroTypescriptConfig({
    ignores: ["dist", "lib", "reports"],
    testFramework: "vitest",
  }),
  // oxfmt formats now (`npm run format`)
  { rules: { "prettier/prettier": "off" } },
];
