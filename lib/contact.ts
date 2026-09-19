import nodemailer from "nodemailer";
import { createHash } from "node:crypto";

export type ContactInput = {
  name: string;
  email: string;
  message: string;
  website: string;
};
export type ContactResult = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<keyof ContactInput, string>>;
};
type Env = Record<string, string | undefined>;
type Dependencies = {
  env?: Env;
  limit?: (key: string) => Promise<boolean>;
  send?: (input: ContactInput) => Promise<boolean>;
};

const emailPattern = /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/;
const localLimits = new Map<string, { count: number; until: number }>();

export function contactConfigured(env: Env = process.env) {
  return Boolean(
    env.SMTP_HOST &&
    env.SMTP_PORT &&
    env.SMTP_USER &&
    env.SMTP_PASS &&
    env.SMTP_FROM &&
    emailPattern.test(env.CONTACT_TO || "a.sulzhyk@gmail.com") &&
    (env.NODE_ENV !== "production" ||
      (env.UPSTASH_REDIS_REST_URL &&
        env.UPSTASH_REDIS_REST_TOKEN &&
        env.RATE_LIMIT_IP_HEADER)),
  );
}

export async function rateLimit(
  key: string,
  env: Env = process.env,
): Promise<boolean> {
  if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
    const script =
      "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],900) end; return n";
    const response = await fetch(env.UPSTASH_REDIS_REST_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["EVAL", script, "1", `portfolio:contact:${key}`]),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error("Limiter unavailable");
    const data = await response.json();
    if (typeof data.result !== "number")
      throw new Error("Invalid limiter response");
    return data.result <= 5;
  }
  if (env.NODE_ENV === "production")
    throw new Error("Production limiter unavailable");
  const now = Date.now();
  for (const [k, v] of localLimits) if (v.until <= now) localLimits.delete(k);
  const entry = localLimits.get(key) ?? { count: 0, until: now + 900000 };
  entry.count++;
  localLimits.set(key, entry);
  return entry.count <= 5;
}

export async function sendContact(input: ContactInput, env: Env = process.env) {
  const port = Number(env.SMTP_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535)
    throw new Error("Invalid SMTP port");
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  const to = env.CONTACT_TO || "a.sulzhyk@gmail.com";
  const result = await transport.sendMail({
    from: env.SMTP_FROM,
    to,
    replyTo: input.email,
    subject: `Portfolio inquiry from ${input.name}`,
    text: `${input.message}\n\nName: ${input.name}\nEmail: ${input.email}`,
  });
  return result.accepted.some(
    (address) =>
      typeof address === "string" && address.toLowerCase() === to.toLowerCase(),
  );
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("empty");
  let size = 0;
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16384) {
        await reader.cancel();
        throw new Error("large");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function createContactHandler(deps: Dependencies = {}) {
  return async function POST(request: Request) {
    const env = deps.env ?? process.env;
    const reply = (status: number, result: ContactResult) =>
      Response.json(result, {
        status,
        headers: {
          "Cache-Control": "no-store",
          ...(status === 429 ? { "Retry-After": "900" } : {}),
        },
      });
    const origin = request.headers.get("origin");
    if (
      origin &&
      origin !== new URL(request.url).origin &&
      origin !== env.SITE_URL
    )
      return reply(403, {
        ok: false,
        message: "Please send your message from this website.",
      });
    if (!request.headers.get("content-type")?.includes("application/json"))
      return reply(415, {
        ok: false,
        message: "Please submit the contact form.",
      });
    let body: unknown;
    try {
      body = await readBody(request);
    } catch {
      return reply(400, {
        ok: false,
        message:
          "Your message could not be read. Keep it under 5,000 characters.",
      });
    }
    if (!body || typeof body !== "object" || Array.isArray(body))
      return reply(400, {
        ok: false,
        message: "Please check the form fields.",
      });
    const raw = body as Record<string, unknown>;
    const input: ContactInput = {
      name: typeof raw.name === "string" ? raw.name.trim() : "",
      email: typeof raw.email === "string" ? raw.email.trim() : "",
      message: typeof raw.message === "string" ? raw.message.trim() : "",
      website: typeof raw.website === "string" ? raw.website : "",
    };
    if (input.website)
      return reply(400, {
        ok: false,
        message: "Unable to submit this message.",
      });
    const errors: ContactResult["errors"] = {};
    if (
      input.name.length < 2 ||
      input.name.length > 100 ||
      /[\r\n]/.test(input.name)
    )
      errors.name = "Enter a name between 2 and 100 characters.";
    if (input.email.length > 254 || !emailPattern.test(input.email))
      errors.email = "Enter a valid email address.";
    if (input.message.length < 10 || input.message.length > 5000)
      errors.message = "Enter a message between 10 and 5,000 characters.";
    if (Object.keys(errors).length)
      return reply(400, {
        ok: false,
        message: "Please check the highlighted fields.",
        errors,
      });
    if (!contactConfigured(env))
      return reply(503, {
        ok: false,
        message:
          "The form is temporarily unavailable. Please email a.sulzhyk@gmail.com directly.",
      });
    const header = env.RATE_LIMIT_IP_HEADER;
    const ip = header ? request.headers.get(header)?.trim() : null;
    if (env.NODE_ENV === "production" && !ip)
      return reply(503, {
        ok: false,
        message:
          "The form is temporarily unavailable. Please email me directly.",
      });
    const key = createHash("sha256")
      .update(ip || "local-development")
      .digest("hex");
    try {
      if (!(await (deps.limit ? deps.limit(key) : rateLimit(key, env))))
        return reply(429, {
          ok: false,
          message:
            "Too many messages. Please try again in 15 minutes or email me directly.",
        });
    } catch {
      return reply(503, {
        ok: false,
        message:
          "The form is temporarily unavailable. Please email me directly.",
      });
    }
    try {
      const accepted = await (deps.send
        ? deps.send(input)
        : sendContact(input, env));
      if (!accepted) throw new Error("Not accepted");
      return reply(200, {
        ok: true,
        message: "Your message has been sent. Thank you for getting in touch.",
      });
    } catch {
      return reply(502, {
        ok: false,
        message:
          "Your message could not be sent. Please try again or email me directly.",
      });
    }
  };
}
