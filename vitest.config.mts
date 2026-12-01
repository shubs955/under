import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  test: {
    include: ["game/**/*.test.ts", "lib/**/*.test.ts"],
    environment: "node",
    coverage: { include: ["game/**/*.ts"], exclude: ["**/*.test.ts"] },
  },
});
