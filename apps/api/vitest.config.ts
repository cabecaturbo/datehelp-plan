import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  // Prevent vite from walking up to user-level PostCSS configs
  css: { postcss: null },
  resolve: {
    alias: {
      // Point to monorepo shared sources during tests to avoid stale copies
      "@shared": path.resolve(__dirname, "../../packages/shared/src"),
    },
  },
  test: {
    globals: true,
    environment: "node",
    include: ["test/**/*.test.ts"],
  },
});


