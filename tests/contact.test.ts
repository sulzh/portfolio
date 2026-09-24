import { test, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import {
  createContactHandler,
  rateLimit,
  sendContact,
  contactConfigured,
} from "../lib/contact";
const env = {
  NODE_ENV: "test",
  RESEND_API_KEY: "fake-key",
  CONTACT_FROM: "portfolio@example.com",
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
test("valid contact waits for mock email API acceptance", async () => {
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
  subjectInjection: { ...valid, name: "Visitor\r\nBcc: x@y.com" },
  nameControlCharacter: { ...valid, name: "Test\u0000Visitor" },
  emailControlCharacter: { ...valid, email: "test\u0000@example.com" },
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
test("email API exception and rejection preserve failure", async () => {
  for (const send of [
    async () => false,
    async () => {
      throw new Error("email API failed");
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
test("rate limit returns 429 with retry information before email API", async () => {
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
test("requires exact JSON media type before calling external services", async () => {
  let calls = 0;
  const handler = createContactHandler({
    env,
    limit: async () => {
      calls++;
      return true;
    },
    send: async () => {
      calls++;
      return true;
    },
  });
  for (const type of [
    "text/plain; application/json",
    "text/plain; charset=application/json",
    "application/json-patch+json",
  ]) {
    assert.equal(
      (await handler(request(valid, { "Content-Type": type }))).status,
      415,
    );
  }
  assert.equal(calls, 0);
  assert.equal(
    (
      await handler(
        request(valid, {
          "Content-Type": "Application/JSON; charset=utf-8",
        }),
      )
    ).status,
    200,
  );
});

test("Unicode names and HTML-like messages remain plain text with fixed recipients", async () => {
  const message = '<script>alert("test")</script>\nA & B < C';
  let sent = false;
  mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    const payload = JSON.parse(String(init.body));
    assert.equal(payload.html, undefined);
    assert.ok(payload.text.startsWith(message));
    assert.deepEqual(payload.to, [env.CONTACT_TO]);
    assert.equal(payload.from, env.CONTACT_FROM);
    assert.equal(payload.reply_to, valid.email);
    assert.equal(payload.bcc, undefined);
    sent = true;
    return Response.json({ id: "sent" });
  });
  const response = await createContactHandler({ env, limit: async () => true })(
    request({
      ...valid,
      name: "Олександр O’Connor",
      message,
      to: "attacker@example.com",
      bcc: "attacker@example.com",
    }),
  );
  assert.equal(response.status, 200);
  assert.equal(sent, true);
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
test("Resend adapter uses server sender and recipient with visitor reply_to", async () => {
  mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(url, "https://api.resend.com/emails");
    assert.equal(
      (init.headers as Record<string, string>).Authorization,
      "Bearer fake-key",
    );
    const message = JSON.parse(String(init.body));
    assert.equal(message.from, env.CONTACT_FROM);
    assert.deepEqual(message.to, [env.CONTACT_TO]);
    assert.equal(message.reply_to, valid.email);
    assert.match(message.text, /product engineering/);
    return Response.json({ id: "message-id" });
  });
  assert.equal(await sendContact(valid, env), true);
});
test("Resend rejection or missing message ID is not success", async () => {
  for (const response of [
    Response.json({ error: "rejected" }, { status: 403 }),
    Response.json({}),
  ]) {
    mock.method(globalThis, "fetch", async () => response);
    assert.equal(await sendContact(valid, env), false);
  }
});

test("Pages Function checks runtime config and fails closed without secrets", async () => {
  const { onRequest } = await import("../functions/api/contact");
  const status = await onRequest({
    request: new Request("https://example.com/api/contact"),
    env: {},
  });
  assert.deepEqual(await status.json(), { configured: false });
  assert.equal(status.headers.get("Cache-Control"), "no-store");
  assert.equal(
    (await onRequest({ request: request(valid), env: {} })).status,
    503,
  );
  assert.equal(
    (
      await onRequest({
        request: new Request("https://example.com/api/contact", {
          method: "DELETE",
        }),
        env: {},
      })
    ).status,
    405,
  );
});
test("Pages Function uses Cloudflare IP and Resend with runtime bindings", async () => {
  const { onRequest } = await import("../functions/api/contact");
  const runtime = {
    ...env,
    UPSTASH_REDIS_REST_URL: "https://redis.invalid",
    UPSTASH_REDIS_REST_TOKEN: "fake",
  };
  let calls = 0;
  mock.method(globalThis, "fetch", async (url: string) => {
    calls++;
    return url === runtime.UPSTASH_REDIS_REST_URL
      ? Response.json({ result: 1 })
      : Response.json({ id: "sent" });
  });
  assert.equal(
    (
      await onRequest({
        request: request(valid, { "x-real-ip": "192.0.2.1" }),
        env: runtime,
      })
    ).status,
    503,
  );
  assert.equal(calls, 0);
  assert.equal(
    (
      await onRequest({
        request: request(valid, { "CF-Connecting-IP": "192.0.2.1" }),
        env: runtime,
      })
    ).status,
    200,
  );
  assert.equal(calls, 2);
});
