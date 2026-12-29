import { defineConfig } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3321);

/** `yarn build` 결과를 띄워 실제 브라우저로 핵심 흐름을 확인한다. */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 4,
  timeout: 30_000,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  webServer: {
    command: `node node_modules/next/dist/bin/next start -p ${PORT}`,
    url: `http://localhost:${PORT}/ko`,
    reuseExistingServer: false,
  },
});
