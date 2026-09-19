# Andrii Sulzhyk — portfolio

A local-first Next.js App Router portfolio built with React, TypeScript, Node.js, D3 force simulation, CSS Modules, and Nodemailer. No messages are stored, and there is no CMS, account system, or analytics integration.

## Run

Node.js 22.13+ and npm are required.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://127.0.0.1:3000. SMTP configuration is optional for previewing: without it, the form is disabled and a direct email link remains available.

### Hot reload / Fast Refresh

Use `npm run dev` while editing the site. Next.js watches React/TypeScript and CSS files and updates the browser automatically on save. React component state is preserved when Fast Refresh can safely do so; some changes require an automatic full reload.

If your filesystem does not reliably emit file-change events (for example, a mounted volume), stop the dev server and run `npm run dev:poll`. This uses Webpack with a one-second polling interval. It needs no additional dependencies. Both commands use http://127.0.0.1:3000; run only one at a time.

`npm start` serves the production build and does not hot-reload source changes. Restart the development server after changing its command or environment configuration.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm start
```

Browser tests: `npx playwright install chromium` once, then `npm run build && npm run test:e2e`. They launch the production build on port 3100 with fake configuration and intercept form requests; no actual email is sent. They cover 360/768/1440 px, overflow, project ordering, PDF downloads, graph/list controls, keyboard/touch, reduced motion, animation cycling and pause. Screenshots are written to ignored `test-results/`. Tests use an isolated browser, not your everyday browser session.

## Content and screenshots

Edit `lib/content.ts` for the profile, titles, skills, graph connections, chronological projects, and social links. Dates describe employment periods. Undated freelance work is deliberately outside that chronology.

Put a real screenshot in `public/projects/`, then add an `image` object to the relevant project:

```ts
image: {
  src: '/projects/rail.webp',
  alt: 'Describe the actual interface shown in this screenshot',
  width: 1600,
  height: 1200,
}
```

No component edits are needed. Without an image, the site displays a clearly labelled neutral placeholder. Only use material you are allowed to share.

The downloadable résumé is the original supplied PDF at `public/Andrii_Sulzhyk_Software_Engineer_CV.pdf`. Replace that file to update it. The existing social preview at `public/og.png` was preserved; it is included in metadata only when `SITE_URL` is configured.

Theme tokens live in `app/globals.css`; layout styles in `app/portfolio.module.css`. Fonts are bundled locally, with no runtime Google Fonts request.

## Contact endpoint

`POST /api/contact` accepts JSON `{ name, email, message, website }`; `website` is an empty honeypot. Name: 2–100 characters; email: valid, max 254; message: 10–5,000; request body: max 16 KiB. Responses have `{ ok, message, errors? }` with 200, 400, 403, 415, 429, 502, or 503 status codes. Success is returned only when SMTP accepts the configured recipient. The user email is Reply-To, never the sender. Fields remain filled after an error.

Configure SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, and optionally CONTACT_TO (defaults to a.sulzhyk@gmail.com). SMTP_FROM must be a verified sender on your mail provider. Port 465 uses TLS; other ports require STARTTLS. Secrets must remain server-side and must never use NEXT_PUBLIC_ prefixes.

Production also requires UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN and RATE_LIMIT_IP_HEADER. The limiter atomically allows five attempts per 15 minutes per SHA-256-hashed client IP. Redis stores only short-lived counters, not message contents or raw IP addresses. If the limiter is unavailable, sending fails closed. Development uses a process-local limiter.

RATE_LIMIT_IP_HEADER must name a single-IP header that your hosting proxy overwrites. Configure the reverse proxy to replace the header and prevent direct access to the Node.js server. Never trust a freely supplied X-Forwarded-For value. Configure the hosting proxy's own request/body/time limits as well.

Set SITE_URL to the public canonical origin before the production build. Without it, canonical URLs and social image URLs are omitted, sitemap is empty, and robots disallows indexing. Restart after changing runtime secrets; rebuild after changing SITE_URL.

## Runtime and existing Sites configuration

The requested SMTP implementation needs a **Node.js host with outbound SMTP access**; this is not a static export or a Cloudflare Worker application. The pre-existing Sites manifest, assets, Worker scaffold, and dependencies are preserved. Original Vinext commands remain under `sites:dev`, `sites:build`, and `sites:start` for reference, but are not a supported deployment path for the new SMTP endpoint. Do not deploy this version with those commands without a separate runtime adaptation.

The active TypeScript configuration checks the Next.js application and tests; inactive Worker/D1 scaffold files are excluded. The old `tests/rendered-html.test.mjs` checks a removed starter skeleton and is not part of the active test command.

No site was published and no real email was sent. SMTP is tested with mocks; real provider delivery and production proxy/Redis wiring require configuration and a separately authorized delivery test.

## Validation completed

- TypeScript, ESLint, formatting, and production Webpack build passed.
- 20 server tests passed, including SMTP mocks, validation, abuse protection, and failure paths.
- 7 Chromium tests passed against the production build, including 360/768/1440 px layouts, keyboard/touch graph interaction, hero cycling without height changes, pause, reduced motion, and mocked form responses.
- Desktop and mobile screenshots were reviewed. The download matches the supplied résumé byte-for-byte.
- `npm audit --omit=dev` reported zero production vulnerabilities. Retained legacy Sites development tooling was not migrated or security-remediated as part of this change.
- Actual provider email delivery, production Redis/proxy integration, and other browser engines were not tested.
