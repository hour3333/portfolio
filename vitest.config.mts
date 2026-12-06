import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Unit tests for plain functions and the site's content (npm test).
// "@/…" points at src/, like in tsconfig.json.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
