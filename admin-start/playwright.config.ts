import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./test/browser",
  fullyParallel: false,
  use: {
    baseURL: "http://127.0.0.1:3300",
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
  },
  webServer: [
    {
      command: "node api/.next/standalone/api/server.js",
      url: "http://127.0.0.1:3301/api/overview",
      env: { PORT: "3301", HOSTNAME: "0.0.0.0", ADMIN_DATA_SOURCE: "demo" },
      reuseExistingServer: false,
    },
    {
      command: "node app/.output/server/index.mjs",
      url: "http://127.0.0.1:3300",
      env: {
        PORT: "3300",
        HOSTNAME: "0.0.0.0",
        ADMIN_DATA_SOURCE: "demo",
        ADMIN_API_URL: "http://127.0.0.1:3301",
      },
      reuseExistingServer: false,
    },
  ],
});
