import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  // Prevent vite from walking up to user-level PostCSS configs
  css: { postcss: null },
  resolve: {
    alias: {
      "@shared": path.resolve(__dirname, "shared"),
    },
  },
  test: {
    globals: true,
    environment: "node",
    include: ["test/**/*.test.ts"],
  },
});


