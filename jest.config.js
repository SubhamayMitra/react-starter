export default {
  testEnvironment: "jsdom",

  // Where tests live
  roots: ["<rootDir>/src"],

  // File extensions Jest understands
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"],

  // Transform TS/TSX using ts-jest (ESM)
  transform: {
    "^.+\\.(ts|tsx)$": [
      "ts-jest",
      {
        useESM: true,
        tsconfig: "tsconfig.json",
      },
    ],
  },

  // Test match patterns
  testMatch: [
    "**/?(*.)+(test).[tj]s?(x)"
  ],

  // Support ESM imports in Jest
  extensionsToTreatAsEsm: [".ts", ".tsx"],

  /* ---------------------------------- */
  /* Coverage configuration             */
  /* ---------------------------------- */
  collectCoverage: true,

  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!src/**/index.ts",
    "!src/**/index.tsx",
    "!src/test/**",
    "!src/**/__mocks__/**",
  ],

  coverageDirectory: "<rootDir>/coverage",

  coverageReporters: ["text", "text-summary", "html", "lcov", "json-summary"],

  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
    // Example: stricter rules for core folders
    "./src/components/": {
      branches: 85,
      functions: 85,
      lines: 85,
      statements: 85,
    },
    // "./src/utils/": {
    //   lines: 90,
    // },
  },

  /* ---------------------------------- */
  /* Module mocking                     */
  /* ---------------------------------- */
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "\\.(css|scss|sass)$": "identity-obj-proxy",
    "\\.(png|jpg|jpeg|gif|svg)$": "<rootDir>/src/test/__mocks__/fileMock.js",
  },

  setupFilesAfterEnv: ["<rootDir>/src/test/setupTests.ts"],

  testPathIgnorePatterns: ["/node_modules/", "/dist/", "/coverage/", "/build/", "/src/test/__mocks__/", "/src/test/setupTests.ts", "/src/utils/loaders/styles.js", "/webpack.config.js", "/webpack.dev.js", "/webpack.prod.js"],

  //CI friendly options
  clearMocks: true,
  resetMocks: true,
  restoreMocks: true,
  // Better output
  verbose: true,
};
