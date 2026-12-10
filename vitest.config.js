import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    environment: "node",
    testTimeout: 30_000,
    hookTimeout: 60_000,
    // The security tests share one local database; run files one at a time.
    fileParallelism: false,
  },
});
