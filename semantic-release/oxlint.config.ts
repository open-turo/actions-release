import { defineConfig } from "oxlint";

/**
 * Lint config for the semantic-release action, run by oxlint (`npm run lint`).
 *
 * The proposed `@open-turo/oxlint-config` package does not exist yet, so the
 * first part of this file ("Shared rules") spells out, as oxlint rules, what
 * `@open-turo/eslint-config-typescript` 23.2.7 enabled here with
 * `{ testFramework: "vitest", typescript: true }`. Once that package exists,
 * this file becomes a call to it with the same options: this repo has no
 * rules of its own.
 *
 * Differences from the ESLint config, as RFC-502 proposes:
 * - sonarjs is off, except cognitive complexity (complexity/complexity, 25).
 * - Formatting is not linted: oxfmt formats (`npm run format`).
 * - No oxlint equivalent, dropped: import/no-extraneous-dependencies,
 *   import/no-unresolved (tsc reports it), no-octal, no-dupe-args,
 *   vitest/unbound-method, eslint-plugin-json, and n/no-extraneous-import,
 *   n/no-extraneous-require, n/no-missing-require, n/no-unpublished-import,
 *   n/no-unpublished-require.
 * - unicorn/no-array-push-push is replaced by the native
 *   unicorn/prefer-single-call.
 * - Rules that are off in the shared config are left out: with
 *   `categories: { correctness: "off" }` only the rules listed here run.
 */

// Shared rules (stand-in for @open-turo/oxlint-config)

/** Every file: ESLint core (eslint:recommended), import, unicorn (flat/recommended) and the n rules oxlint has natively. */
const sharedRules = {
  "constructor-super": "error",
  "for-direction": "error",
  "getter-return": "error",
  "import/export": "error",
  "import/no-default-export": "error",
  "import/no-duplicates": "warn",
  "import/no-named-as-default": "warn",
  "import/no-named-as-default-member": "warn",
  "no-async-promise-executor": "error",
  "no-case-declarations": "error",
  "no-class-assign": "error",
  "no-compare-neg-zero": "error",
  "no-cond-assign": "error",
  "no-const-assign": "error",
  "no-constant-binary-expression": "error",
  "no-constant-condition": "error",
  "no-control-regex": "error",
  "no-debugger": "error",
  "no-delete-var": "error",
  "no-dupe-class-members": "error",
  "no-dupe-else-if": "error",
  "no-dupe-keys": "error",
  "no-duplicate-case": "error",
  "no-empty": "error",
  "no-empty-character-class": "error",
  "no-empty-pattern": "error",
  "no-empty-static-block": "error",
  "no-ex-assign": "error",
  "no-extra-boolean-cast": "error",
  "no-fallthrough": "error",
  "no-func-assign": "error",
  "no-global-assign": "error",
  "no-import-assign": "error",
  "no-invalid-regexp": "error",
  "no-irregular-whitespace": "error",
  "no-loss-of-precision": "error",
  "no-misleading-character-class": "error",
  "no-new-native-nonconstructor": "error",
  "no-nonoctal-decimal-escape": "error",
  "no-obj-calls": "error",
  "no-prototype-builtins": "error",
  "no-redeclare": "error",
  "no-regex-spaces": "error",
  "no-self-assign": "error",
  "no-setter-return": "error",
  "no-shadow-restricted-names": "error",
  "no-sparse-arrays": "error",
  "no-this-before-super": "error",
  "no-undef": "error",
  "no-unreachable": "error",
  "no-unsafe-finally": "error",
  "no-unsafe-negation": "error",
  "no-unsafe-optional-chaining": "error",
  "no-unused-labels": "error",
  "no-unused-private-class-members": "error",
  "no-unused-vars": "error",
  "no-useless-backreference": "error",
  "no-useless-catch": "error",
  "no-useless-escape": "error",
  "no-with": "error",
  "node/no-exports-assign": "error",
  "require-yield": "error",
  "unicorn/catch-error-name": "error",
  "unicorn/consistent-empty-array-spread": "error",
  "unicorn/consistent-existence-index-check": "error",
  "unicorn/consistent-function-scoping": "error",
  "unicorn/error-message": "error",
  "unicorn/escape-case": "error",
  "unicorn/explicit-length-check": "error",
  "unicorn/filename-case": "error",
  "unicorn/import-style": "error",
  "unicorn/new-for-builtins": "error",
  "unicorn/no-abusive-eslint-disable": "error",
  "unicorn/no-anonymous-default-export": "error",
  "unicorn/no-array-callback-reference": "error",
  "unicorn/no-array-for-each": "error",
  "unicorn/no-array-method-this-argument": "error",
  "unicorn/no-array-reduce": "error",
  "unicorn/no-await-expression-member": "error",
  "unicorn/no-await-in-promise-methods": "error",
  "unicorn/no-console-spaces": "error",
  "unicorn/no-document-cookie": "error",
  "unicorn/no-empty-file": "error",
  "unicorn/no-hex-escape": "error",
  "unicorn/no-instanceof-array": "error",
  "unicorn/no-invalid-fetch-options": "error",
  "unicorn/no-invalid-remove-event-listener": "error",
  "unicorn/no-length-as-slice-end": "error",
  "unicorn/no-lonely-if": "error",
  "unicorn/no-magic-array-flat-depth": "error",
  "unicorn/no-negated-condition": "error",
  "unicorn/no-negation-in-equality-check": "error",
  "unicorn/no-new-array": "error",
  "unicorn/no-new-buffer": "error",
  "unicorn/no-null": "error",
  "unicorn/no-object-as-default-parameter": "error",
  "unicorn/no-process-exit": "error",
  "unicorn/no-single-promise-in-promise-methods": "error",
  "unicorn/no-static-only-class": "error",
  "unicorn/no-thenable": "error",
  "unicorn/no-this-assignment": "error",
  "unicorn/no-typeof-undefined": "error",
  "unicorn/no-unnecessary-await": "error",
  "unicorn/no-unreadable-array-destructuring": "error",
  "unicorn/no-unreadable-iife": "error",
  "unicorn/no-useless-fallback-in-spread": "error",
  "unicorn/no-useless-length-check": "error",
  "unicorn/no-useless-promise-resolve-reject": "error",
  "unicorn/no-useless-spread": "error",
  "unicorn/no-useless-switch-case": "error",
  "unicorn/no-useless-undefined": "error",
  "unicorn/no-zero-fractions": "error",
  "unicorn/numeric-separators-style": "error",
  "unicorn/prefer-add-event-listener": "error",
  "unicorn/prefer-array-find": "error",
  "unicorn/prefer-array-flat": "error",
  "unicorn/prefer-array-flat-map": "error",
  "unicorn/prefer-array-index-of": "error",
  "unicorn/prefer-array-some": "error",
  "unicorn/prefer-at": "error",
  "unicorn/prefer-blob-reading-methods": "error",
  "unicorn/prefer-code-point": "error",
  "unicorn/prefer-date-now": "error",
  "unicorn/prefer-default-parameters": "error",
  "unicorn/prefer-dom-node-append": "error",
  "unicorn/prefer-dom-node-dataset": "error",
  "unicorn/prefer-dom-node-remove": "error",
  "unicorn/prefer-dom-node-text-content": "error",
  "unicorn/prefer-event-target": "error",
  "unicorn/prefer-export-from": "error",
  "unicorn/prefer-global-this": "error",
  "unicorn/prefer-includes": "error",
  "unicorn/prefer-keyboard-event-key": "error",
  "unicorn/prefer-logical-operator-over-ternary": "error",
  "unicorn/prefer-math-min-max": "error",
  "unicorn/prefer-math-trunc": "error",
  "unicorn/prefer-modern-dom-apis": "error",
  "unicorn/prefer-modern-math-apis": "error",
  "unicorn/prefer-module": "error",
  "unicorn/prefer-native-coercion-functions": "error",
  "unicorn/prefer-negative-index": "error",
  "unicorn/prefer-node-protocol": "error",
  "unicorn/prefer-number-properties": "error",
  "unicorn/prefer-object-from-entries": "error",
  "unicorn/prefer-optional-catch-binding": "error",
  "unicorn/prefer-prototype-methods": "error",
  "unicorn/prefer-query-selector": "error",
  "unicorn/prefer-reflect-apply": "error",
  "unicorn/prefer-regexp-test": "error",
  "unicorn/prefer-set-has": "error",
  "unicorn/prefer-set-size": "error",
  "unicorn/prefer-single-call": "error",
  "unicorn/prefer-spread": "error",
  "unicorn/prefer-string-raw": "error",
  "unicorn/prefer-string-replace-all": "error",
  "unicorn/prefer-string-slice": "error",
  "unicorn/prefer-string-starts-ends-with": "error",
  "unicorn/prefer-string-trim-start-end": "error",
  "unicorn/prefer-structured-clone": "error",
  "unicorn/prefer-ternary": "error",
  "unicorn/prefer-top-level-await": "error",
  "unicorn/prefer-type-error": "error",
  "unicorn/relative-url-style": "error",
  "unicorn/require-array-join-separator": "error",
  "unicorn/require-number-to-fixed-digits-argument": "error",
  "unicorn/switch-case-braces": "error",
  "unicorn/text-encoding-identifier-case": "error",
  "unicorn/throw-new-error": "error",
  "use-isnan": "error",
  "valid-typeof": "error",
};

/** perfectionist has no native port: it runs as a JS plugin (recommended-alphabetical plus the shared config's overrides). */
const perfectionistRules = {
  "perfectionist/sort-array-includes": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-classes": [
    "error",
    {
      groups: [
        "index-signature",
        ["static-property", "static-accessor-property"],
        ["static-get-method", "static-set-method"],
        ["protected-static-property", "protected-static-accessor-property"],
        ["protected-static-get-method", "protected-static-set-method"],
        ["private-static-property", "private-static-accessor-property"],
        ["private-static-get-method", "private-static-set-method"],
        "static-block",
        ["property", "accessor-property"],
        ["protected-property", "protected-accessor-property"],
        ["private-property", "private-accessor-property"],
        "constructor",
        ["get-method", "set-method"],
        ["protected-get-method", "protected-set-method"],
        ["private-get-method", "private-set-method"],
        ["static-method", "static-function-property"],
        ["protected-static-method", "protected-static-function-property"],
        ["private-static-method", "private-static-function-property"],
        ["method", "function-property"],
        ["protected-method", "protected-function-property"],
        ["private-method", "private-function-property"],
        "unknown",
      ],
    },
  ],
  "perfectionist/sort-decorators": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-enums": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-export-attributes": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-exports": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-heritage-clauses": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-import-attributes": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-imports": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-interfaces": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-intersection-types": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-jsx-props": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-maps": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-modules": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-named-exports": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-named-imports": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-object-types": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-objects": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-sets": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
  "perfectionist/sort-switch-case": [
    "error",
    {
      type: "natural",
    },
  ],
  "perfectionist/sort-union-types": [
    "error",
    {
      type: "natural",
    },
  ],
  "perfectionist/sort-variable-declarations": [
    "error",
    {
      order: "asc",
      type: "alphabetical",
    },
  ],
};

/** unicorn rules oxlint has not ported, run from eslint-plugin-unicorn as a JS plugin. A JS plugin cannot reuse the native plugin's name. */
const unicornJsRules = {
  "unicorn-js/expiring-todo-comments": "error",
  "unicorn-js/no-for-loop": "error",
  "unicorn-js/no-unnecessary-polyfills": "error",
  "unicorn-js/prefer-switch": "error",
  "unicorn-js/prevent-abbreviations": "error",
};

/** eslint-plugin-n rules oxlint has not ported, run as a JS plugin (flat/recommended minus the rules the RFC drops). */
const nodeJsRules = {
  "n/hashbang": "error",
  "n/no-deprecated-api": "error",
  "n/no-process-exit": "error",
  "n/no-unsupported-features/es-builtins": "error",
  "n/no-unsupported-features/node-builtins": "error",
  "n/process-exit-as-throw": "error",
};

/** Replaces sonarjs/cognitive-complexity (the only sonarjs rule kept, per the RFC). Cyclomatic complexity is set high enough never to report. */
const complexityRules = {
  "complexity/complexity": [
    "error",
    {
      cognitive: 25,
      cyclomatic: 1000,
    },
  ],
};

/** typescript-eslint's eslint-recommended for TypeScript files: turns off the core rules TypeScript already enforces and turns on a few more. @oxlint/migrate drops this block (nested `files` globs). */
const typescriptEslintRecommendedRules = {
  "constructor-super": "off",
  "getter-return": "off",
  "no-class-assign": "off",
  "no-const-assign": "off",
  "no-dupe-class-members": "off",
  "no-dupe-keys": "off",
  "no-func-assign": "off",
  "no-import-assign": "off",
  "no-new-native-nonconstructor": "off",
  "no-obj-calls": "off",
  "no-setter-return": "off",
  "no-this-before-super": "off",
  "no-undef": "off",
  "no-unreachable": "off",
  "no-unsafe-negation": "off",
  "no-var": "error",
  "no-with": "off",
  "prefer-const": "error",
  "prefer-rest-params": "error",
  "prefer-spread": "error",
};

/** TypeScript files: typescript-eslint strictTypeChecked plus the shared config's options. The type-aware rules run in oxlint-tsgolint. */
const sharedTypeScriptRules = {
  "no-array-constructor": "error",
  "no-implied-eval": "off",
  "no-throw-literal": "off",
  "no-unused-expressions": "error",
  "no-unused-private-class-members": "off",
  "no-unused-vars": [
    "error",
    {
      argsIgnorePattern: "^_",
    },
  ],
  "no-useless-constructor": "error",
  "prefer-promise-reject-errors": "off",
  "require-await": "off",
  "typescript/await-thenable": "error",
  "typescript/ban-ts-comment": [
    "error",
    {
      minimumDescriptionLength: 10,
    },
  ],
  "typescript/consistent-type-assertions": [
    "error",
    {
      assertionStyle: "never",
    },
  ],
  "typescript/consistent-type-imports": [
    "error",
    {
      disallowTypeAnnotations: true,
      fixStyle: "inline-type-imports",
      prefer: "type-imports",
    },
  ],
  "typescript/no-array-delete": "error",
  "typescript/no-base-to-string": "error",
  "typescript/no-confusing-void-expression": "off",
  "typescript/no-deprecated": "off",
  "typescript/no-duplicate-enum-values": "error",
  "typescript/no-duplicate-type-constituents": "error",
  "typescript/no-dynamic-delete": "error",
  "typescript/no-empty-object-type": "error",
  "typescript/no-explicit-any": "error",
  "typescript/no-extra-non-null-assertion": "error",
  "typescript/no-extraneous-class": "error",
  "typescript/no-floating-promises": "error",
  "typescript/no-for-in-array": "error",
  "typescript/no-generated-empty-object-type": "error",
  "typescript/no-implied-eval": "error",
  "typescript/no-import-type-side-effects": "error",
  "typescript/no-invalid-void-type": "error",
  "typescript/no-meaningless-void-operator": "error",
  "typescript/no-misused-new": "error",
  "typescript/no-misused-promises": "error",
  "typescript/no-misused-spread": "error",
  "typescript/no-mixed-enums": "error",
  "typescript/no-namespace": "error",
  "typescript/no-non-null-asserted-nullish-coalescing": "error",
  "typescript/no-non-null-asserted-optional-chain": "error",
  "typescript/no-non-null-assertion": "error",
  "typescript/no-redundant-type-constituents": "error",
  "typescript/no-require-imports": "error",
  "typescript/no-this-alias": "error",
  "typescript/no-unnecessary-boolean-literal-compare": "off",
  "typescript/no-unnecessary-condition": "off",
  "typescript/no-unnecessary-template-expression": "error",
  "typescript/no-unnecessary-type-arguments": "off",
  "typescript/no-unnecessary-type-assertion": "error",
  "typescript/no-unnecessary-type-constraint": "error",
  "typescript/no-unnecessary-type-conversion": "error",
  "typescript/no-unnecessary-type-parameters": "off",
  "typescript/no-unsafe-argument": "error",
  "typescript/no-unsafe-assignment": "error",
  "typescript/no-unsafe-call": "error",
  "typescript/no-unsafe-declaration-merging": "error",
  "typescript/no-unsafe-enum-assignment": "off",
  "typescript/no-unsafe-enum-comparison": "off",
  "typescript/no-unsafe-function-type": "error",
  "typescript/no-unsafe-member-access": "error",
  "typescript/no-unsafe-return": "error",
  "typescript/no-unsafe-unary-minus": "error",
  "typescript/no-useless-default-assignment": "error",
  "typescript/no-wrapper-object-types": "error",
  "typescript/only-throw-error": "error",
  "typescript/prefer-as-const": "error",
  "typescript/prefer-literal-enum-member": "error",
  "typescript/prefer-namespace-keyword": "error",
  "typescript/prefer-promise-reject-errors": "error",
  "typescript/prefer-reduce-type-parameter": "error",
  "typescript/prefer-return-this-type": "error",
  "typescript/related-getter-setter-pairs": "error",
  "typescript/require-await": "error",
  "typescript/restrict-plus-operands": [
    "error",
    {
      allowAny: false,
      allowBoolean: false,
      allowNullish: false,
      allowNumberAndString: false,
      allowRegExp: false,
    },
  ],
  "typescript/restrict-template-expressions": [
    "error",
    {
      allowAny: false,
      allowBoolean: false,
      allowNever: false,
      allowNullish: false,
      allowNumber: true,
      allowRegExp: false,
    },
  ],
  "typescript/return-await": ["error", "error-handling-correctness-only"],
  "typescript/triple-slash-reference": "error",
  "typescript/unbound-method": "error",
  "typescript/unified-signatures": "error",
  "typescript/use-unknown-in-catch-callback-variable": "error",
};

/** Test files: the shared config's test-framework rules. */
const sharedTestRules = {
  "typescript/unbound-method": "off",
  "vitest/expect-expect": "error",
  "vitest/no-commented-out-tests": "error",
  "vitest/no-conditional-expect": "error",
  "vitest/no-disabled-tests": "warn",
  "vitest/no-focused-tests": "error",
  "vitest/no-identical-title": "error",
  "vitest/no-import-node-test": "error",
  "vitest/no-interpolation-in-snapshots": "error",
  "vitest/no-mocks-import": "error",
  "vitest/no-standalone-expect": "error",
  "vitest/no-unneeded-async-expect-function": "error",
  "vitest/prefer-called-exactly-once-with": "error",
  "vitest/require-local-test-context-for-concurrent-snapshots": "error",
  "vitest/valid-describe-callback": "error",
  "vitest/valid-expect": "error",
  "vitest/valid-expect-in-promise": "error",
  "vitest/valid-title": "error",
};

/** Tool config files (`*.config.*`) need a default export. */
const configFileRules = {
  "import/no-default-export": "off",
};

const vitestGlobals = {
  afterAll: "writable",
  afterEach: "writable",
  assert: "writable",
  assertType: "writable",
  beforeAll: "writable",
  beforeEach: "writable",
  chai: "writable",
  describe: "writable",
  expect: "writable",
  expectTypeOf: "writable",
  it: "writable",
  onTestFailed: "writable",
  onTestFinished: "writable",
  suite: "writable",
  test: "writable",
  vi: "writable",
  vitest: "writable",
};

const TS_FILES = ["**/*.{ts,tsx,mts,cts}"];
const TEST_FILES = [
  "**/__tests__/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}",
  "**/*.{spec,test}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}",
];
/** In ESLint, `*.config.*` matched only at the root; here it matches at any depth. */
const CONFIG_FILES = ["**/*.config.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"];

export default defineConfig({
  categories: { correctness: "off" },
  env: { builtin: true, es2024: true, node: true },
  ignorePatterns: ["**/.yalc/**", "**/dist/**", "lib/**", "reports/**"],
  jsPlugins: [
    "eslint-plugin-perfectionist",
    "eslint-plugin-n",
    "oxlint-plugin-complexity",
    { name: "unicorn-js", specifier: "eslint-plugin-unicorn" },
  ],
  options: {
    reportUnusedDisableDirectives: "error",
    typeAware: true,
  },
  overrides: [
    {
      files: TS_FILES,
      rules: { ...typescriptEslintRecommendedRules, ...sharedTypeScriptRules },
    },
    {
      files: TEST_FILES,
      globals: vitestGlobals,
      rules: sharedTestRules,
    },
    { files: CONFIG_FILES, rules: configFileRules },
  ],
  plugins: ["eslint", "import", "node", "typescript", "unicorn", "vitest"],
  rules: {
    ...sharedRules,
    ...perfectionistRules,
    ...unicornJsRules,
    ...nodeJsRules,
    ...complexityRules,
  },
});
