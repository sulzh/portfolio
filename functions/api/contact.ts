import { contactConfigured, createContactHandler } from "../../lib/contact";

type Context = { request: Request; env: Record<string, string | undefined> };

export async function onRequest({ request, env }: Context): Promise<Response> {
  // Cloudflare supplies this header; never select a client-provided header via env.
  const runtimeEnv = {
    ...env,
    NODE_ENV: "production",
    RATE_LIMIT_IP_HEADER: "CF-Connecting-IP",
  };
  if (request.method === "GET") {
    return Response.json(
      { configured: contactConfigured(runtimeEnv) },
      {
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
  if (request.method === "POST")
    return createContactHandler({ env: runtimeEnv })(request);
  return new Response("Method not allowed", {
    status: 405,
    headers: { Allow: "GET, POST" },
  });
}
