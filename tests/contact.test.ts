import { test, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import nodemailer from "nodemailer";
import {
  createContactHandler,
  rateLimit,
  sendContact,
  contactConfigured,
} from "../lib/contact";
const env = {
  NODE_ENV: "test",
  SMTP_HOST: "smtp.invalid",
  SMTP_PORT: "587",
  SMTP_USER: "test",
  SMTP_PASS: "test",
  SMTP_FROM: "portfolio@example.com",
  CONTACT_TO: "owner@example.com",
};
const valid = {
  name: "Test Visitor",
  email: "visitor@example.com",
  message: "A product engineering opportunity.",
  website: "",
};
const request = (body: unknown, extra: Record<string, string> = {}) =>
  new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...extra },
    body: JSON.stringify(body),
  });
afterEach(() => mock.restoreAll());
test("valid contact waits for mock SMTP acceptance", async () => {
  let sent = false;
  const handler = createContactHandler({
    env,
    limit: async () => true,
    send: async (data) => {
      assert.equal(data.email, valid.email);
      sent = true;
      return true;
    },
  });
  const response = await handler(request(valid));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).ok, true);
  assert.ok(sent);
});
for (const [name, body] of Object.entries({
  empty: {},
  email: { ...valid, email: "bad" },
  headerInjection: { ...valid, email: "a@b.com\r\nBcc: x@y.com" },
  longName: { ...valid, name: "a".repeat(101) },
  shortMessage: { ...valid, message: "Hi" },
  longMessage: { ...valid, message: "a".repeat(5001) },
  wrongTypes: { ...valid, name: 123 },
  honeypot: { ...valid, website: "spam" },
}))
  test(`rejects ${name} without sending`, async () => {
    let sent = false;
    const response = await createContactHandler({
      env,
      send: async () => {
        sent = true;
        return true;
      },
    })(request(body));
    assert.equal(response.status, 400);
    assert.equal(sent, false);
  });
test("malformed JSON and oversized body fail safely", async () => {
  const handler = createContactHandler({ env });
  for (const body of ["{", "a".repeat(17000)]) {
    const response = await handler(
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      }),
    );
    assert.equal(response.status, 400);
  }
});
test("missing config is unavailable, never success", async () => {
  const response = await createContactHandler({ env: {} })(request(valid));
  assert.equal(response.status, 503);
  assert.equal((await response.json()).ok, false);
});
test("SMTP exception and rejection preserve failure", async () => {
  for (const send of [
    async () => false,
    async () => {
      throw new Error("SMTP failed");
    },
  ]) {
    const response = await createContactHandler({
      env,
      limit: async () => true,
      send,
    })(request(valid));
    assert.equal(response.status, 502);
    assert.equal((await response.json()).ok, false);
  }
});
test("rate limit returns 429 with retry information before SMTP", async () => {
  let sent = false;
  const response = await createContactHandler({
    env,
    limit: async () => false,
    send: async () => {
      sent = true;
      return true;
    },
  })(request(valid));
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("Retry-After"), "900");
  assert.equal(sent, false);
});
test("limiter outage fails closed", async () => {
  const response = await createContactHandler({
    env,
    limit: async () => {
      throw new Error("Redis offline");
    },
  })(request(valid));
  assert.equal(response.status, 503);
});
test("rejects cross-origin and unsupported content type", async () => {
  const handler = createContactHandler({ env });
  assert.equal(
    (await handler(request(valid, { origin: "https://attacker.example" })))
      .status,
    403,
  );
  assert.equal(
    (await handler(request(valid, { "Content-Type": "text/plain" }))).status,
    415,
  );
});
test("production requires durable limiter and trusted proxy header", async () => {
  assert.equal(contactConfigured({ ...env, NODE_ENV: "production" }), false);
  const prod = {
    ...env,
    NODE_ENV: "production",
    UPSTASH_REDIS_REST_URL: "https://redis.invalid",
    UPSTASH_REDIS_REST_TOKEN: "fake",
    RATE_LIMIT_IP_HEADER: "x-real-ip",
  };
  assert.equal(
    (await createContactHandler({ env: prod })(request(valid))).status,
    503,
  );
  let key = "";
  assert.equal(
    (
      await createContactHandler({
        env: prod,
        limit: async (k) => {
          key = k;
          return true;
        },
        send: async () => true,
      })(request(valid, { "x-real-ip": "192.0.2.1" }))
    ).status,
    200,
  );
  assert.match(key, /^[a-f0-9]{64}$/);
});
test("development limiter allows five then rejects sixth", async () => {
  const key = `test-${Date.now()}`;
  for (let i = 0; i < 5; i++) assert.equal(await rateLimit(key, {}), true);
  assert.equal(await rateLimit(key, {}), false);
});
test("durable limiter uses atomic increment with expiry", async () => {
  mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    const command = JSON.parse(String(init.body));
    assert.equal(command[0], "EVAL");
    assert.match(command[1], /EXPIRE/);
    assert.equal(command[3], "portfolio:contact:hash");
    return Response.json({ result: 6 });
  });
  assert.equal(
    await rateLimit("hash", {
      UPSTASH_REDIS_REST_URL: "https://redis.invalid",
      UPSTASH_REDIS_REST_TOKEN: "fake",
    }),
    false,
  );
});
test("SMTP adapter uses configured sender/recipient and visitor Reply-To", async () => {
  let message: Record<string, unknown> = {};
  mock.method(
    nodemailer,
    "createTransport",
    (options: Record<string, unknown>) => {
      assert.equal(options.requireTLS, true);
      return {
        sendMail: async (m: Record<string, unknown>) => {
          message = m;
          return { accepted: ["owner@example.com"] };
        },
      };
    },
  );
  assert.equal(await sendContact(valid, env), true);
  assert.equal(message.from, env.SMTP_FROM);
  assert.equal(message.to, env.CONTACT_TO);
  assert.equal(message.replyTo, valid.email);
  assert.match(String(message.text), /product engineering/);
});
test("SMTP adapter does not treat an unaccepted recipient as sent", async () => {
  mock.method(nodemailer, "createTransport", () => ({
    sendMail: async () => ({ accepted: [] }),
  }));
  assert.equal(await sendContact(valid, env), false);
});
