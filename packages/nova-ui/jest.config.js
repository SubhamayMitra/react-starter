export default {
  testEnvironment: "jsdom",

  roots: ["<rootDir>/src"],

  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"],

  transform: {
    "^.+\\.(ts|tsx)$": [
      "ts-jest",
      {
        useESM: true,
        tsconfig: "tsconfig.json",
      },
    ],
  },

  testMatch: ["**/?(*.)+(test).[tj]s?(x)"],

  extensionsToTreatAsEsm: [".ts", ".tsx"],

  collectCoverage: true,

  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!src/**/index.ts",
    "!src/**/index.tsx",
    "!src/**/*.stories.tsx",
    "!src/test/**",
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
  },

  moduleNameMapper: {
    "\\.(css|scss|sass)$": "identity-obj-proxy",
  },

  setupFilesAfterEnv: ["<rootDir>/src/test/setupTests.ts"],

  testPathIgnorePatterns: [
    "/node_modules/",
    "/dist/",
    "/coverage/",
    "/storybook-static/",
  ],

  clearMocks: true,
  resetMocks: true,
  restoreMocks: true,
  verbose: true,
};
