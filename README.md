# Portfolio

Next.js App Router portfolio exported as static HTML for Cloudflare Pages. React interactions and animations run in the browser. The contact endpoint is a Pages Function that sends mail through Resend's HTTPS API and limits submissions with Upstash Redis.

## Local development

Node.js 22.13+ and npm are required.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://127.0.0.1:3000. Next.js dev supports Fast Refresh but does not run Pages Functions, so the contact form is disabled there. Use `npm run dev:poll` if file watching requires polling.

To preview the full Cloudflare application:

```sh
cp .dev.vars.example .dev.vars
# Fill in runtime credentials in .dev.vars if testing real delivery.
npm run build
npm start
```

Wrangler prints the local URL (normally http://127.0.0.1:8788). This serves `out/` and the Pages Function. Rebuild after UI changes. Without mail/Redis credentials the form remains disabled. Submitting with real credentials sends a real email.

## Deploy to Cloudflare Pages

Connect this repository through **Workers & Pages → Create application → Pages → Import an existing Git repository**.

| Setting | Value |
| --- | --- |
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | Leave empty |

Set `SITE_URL` to the canonical public origin, e.g. `https://your-portfolio.pages.dev`, before the build. It controls canonical metadata, sitemap, and robots. Without it the site discourages indexing. Rebuild after changing it or adding a custom domain.

The root `functions/api/contact.ts` is deployed automatically by the Pages Git integration. `public/_routes.json` restricts Function execution to `/api/*`; other assets are served statically. Do not deploy just the `out` folder through dashboard drag-and-drop: that does not compile the Function. For CLI deployment, authenticate Wrangler and run `npm run pages:deploy` (creates a production deployment; use only when ready). The Wrangler project name is `portfolio`; change it to your Pages project name if needed.

### Contact form configuration

In the Pages project's **Settings → Variables and Secrets**, configure these runtime bindings for Production (and separately for Preview if desired):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Secret API key with permission to send email |
| `CONTACT_FROM` | Sender address on a domain verified with Resend |
| `CONTACT_TO` | Recipient; defaults to `a.sulzhyk@gmail.com` |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST endpoint |
| `UPSTASH_REDIS_REST_TOKEN` | Secret Redis REST token |
| `SITE_URL` | Canonical site origin; also needed at build time |

Use a Resend account and verified sender domain. Its test sender is subject to provider recipient restrictions. SMTP credentials are no longer used. Secret values must never use a `NEXT_PUBLIC_` prefix or be committed. Apply a new deployment after changing Cloudflare bindings.

The browser calls `GET /api/contact` to check readiness at runtime; this returns only a boolean and is not cached. `POST /api/contact` validates JSON, limits bodies to 16 KiB, and allows five attempts per 15 minutes per hashed client IP. The Function uses Cloudflare's `CF-Connecting-IP` header, requires the durable limiter, and fails closed on missing configuration or Redis errors. Success means Resend accepted the message, not a guarantee of inbox delivery. No message content is stored in Redis; the mail provider processes message content for delivery.

## Content and images

Edit `lib/content.ts`. Project pictures are in `public/projects/`; add their path, alt text and dimensions to the project. Images are served directly with `images.unoptimized`, because Pages has no Next.js image optimizer. Compress large images before publishing. If replacing an image at the same URL produces stale CDN/browser content, rename the asset or version its URL.

Theme tokens are in `app/globals.css`; layout styles are in `app/portfolio.module.css`. Fonts are bundled locally.

## Checks

```sh
npm test
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

Install Playwright Chromium once with `npx playwright install chromium` if needed. Browser tests use the Pages preview on port 3100 and mock contact submissions; no real mail is sent. Unit tests cover validation, Resend failures, rate limiting and the Pages Function's runtime bindings.

## Legacy scaffold

The existing `sites:*` scripts, `vite.config.ts`, Worker/D1 scaffold and Sites manifest belong to an earlier preview setup. They are not used for this Pages deployment. Use `build`, `start`, and optionally `pages:deploy` instead. If you previously ran a Sites build, remove its generated `.wrangler/deploy/config.json` redirect before using Pages; it points Wrangler to the old Worker configuration.

References: [Cloudflare Pages static Next.js](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/), [Pages Functions](https://developers.cloudflare.com/pages/functions/), [Resend API](https://resend.com/docs/api-reference/emails/send-email).
