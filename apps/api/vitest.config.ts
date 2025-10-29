import { defineConfig } from "vitest/config";

export default defineConfig({
  // Prevent vite from walking up to user-level PostCSS configs
  css: { postcss: null },
  test: {
    globals: true,
    environment: "node",
    include: ["test/**/*.test.ts"],
  },
});


