import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/browser",
  use: { baseURL: "http://127.0.0.1:3100" },
  webServer: {
    command: "npm run start -- --port 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: false,
    env: {
      SMTP_HOST: "smtp.invalid",
      SMTP_PORT: "587",
      SMTP_USER: "test",
      SMTP_PASS: "test",
      SMTP_FROM: "test@example.com",
      UPSTASH_REDIS_REST_URL: "https://redis.invalid",
      UPSTASH_REDIS_REST_TOKEN: "test",
      RATE_LIMIT_IP_HEADER: "x-real-ip",
    },
  },
  reporter: "list",
});
