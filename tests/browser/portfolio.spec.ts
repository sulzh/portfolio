import { test, expect } from "@playwright/test";
import { heroTitles, projects } from "../../lib/content";
for (const width of [360, 768, 1440])
  test(`layout and content at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(
      page.getByRole("heading", { name: "Selected work", exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    const titles = await page.locator("#projects article h3").allTextContents();
    expect(titles).toEqual(projects.map((project) => project.title));
    await expect(
      page.getByRole("button", { name: "Send message" }),
    ).toBeDisabled();
    await page.getByRole("button", { name: "List", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "Frontend", exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Graph", exact: true }).click();
    const node = page.getByRole("button", { name: /^React: / });
    await node.focus();
    await expect(node).toBeFocused();
    await node.press("Enter");
    await expect(node).toHaveAttribute("aria-pressed", "true");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    const pdf = await page.request.get(
      "/Andrii_Sulzhyk_Software_Engineer_CV.pdf",
    );
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()["content-type"]).toContain("pdf");
    await page.screenshot({
      path: `test-results/portfolio-${width}.png`,
      fullPage: true,
    });
  });
for (const width of [360, 768, 1440]) {
  test(`hero keeps Engineering fixed and cycles through configured titles at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.clock.install();
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const stage = page.locator("[data-phase]");
    const prefix = stage.locator("[class*=titleVisible]");
    const suffix = page.locator("h1 [class*=titleSuffix]");
    await expect(prefix).toHaveText(heroTitles.steps[0].prefix);
    await page.getByRole("button", { name: "Pause title animation" }).click();
    await page.clock.fastForward(10000);
    await expect(prefix).toHaveText(heroTitles.steps[0].prefix);
    await page.getByRole("button", { name: "Resume title animation" }).click();
    const position = await suffix.boundingBox();
    const height = (await page.locator("h1").boundingBox())!.height;
    const seen = new Map<string, string>();
    const sequence: string[] = [];
    for (let i = 0; i < 60; i++) {
      const text = ((await prefix.textContent()) ?? "")
        .replace(/\s+/g, " ")
        .trim();
      if (sequence.at(-1) !== text) sequence.push(text);
      seen.set(text, await prefix.evaluate((el) => getComputedStyle(el).color));
      expect(await suffix.boundingBox()).toEqual(position);
      expect((await page.locator("h1").boundingBox())!.height).toBe(height);
      expect(position!.x + position!.width).toBeLessThanOrEqual(width);
      await page.clock.fastForward(800);
    }
    expect([...seen.keys()]).toEqual(
      heroTitles.steps.map((step) => step.prefix),
    );
    const colors = [...seen.values()];
    for (let i = 1; i < colors.length; i++)
      expect(colors[i]).not.toBe(colors[i - 1]);
    expect(sequence.slice(0, heroTitles.steps.length + 1)).toEqual([
      ...heroTitles.steps.map((step) => step.prefix),
      heroTitles.steps[0].prefix,
    ]);
    await expect(
      page.getByRole("button", { name: "Pause title animation" }),
    ).toBeEnabled();
  });
}
test("reduced motion shows the final title without animation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByText("Motion reduced", { exact: true })).toBeVisible();
  await expect(page.locator("[class*=titleVisible]")).toHaveText(
    heroTitles.steps.at(-1)!.prefix,
  );
  await expect(page.locator("h1 [class*=titleSuffix]")).toHaveText(
    "Engineering",
  );
  await expect(page.locator("[data-phase]")).toHaveAttribute(
    "data-phase",
    "still",
  );
});
test("graph supports mobile taps and resizing", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 360, height: 800 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Frontend", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Graph", exact: true }).tap();
  const root = page.getByRole("button", { name: /^Product Engineering:/ });
  await root.tap();
  await expect(root).toHaveAttribute("aria-pressed", "true");
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(root).toBeVisible();
  await context.close();
});
for (const path of ["/", "/rail"])
  test(`contact submitting, success, and errors preserve fields on ${path}`, async ({
    page,
  }) => {
    await page.route("**/api/contact", async (route) => {
      if (route.request().method() === "GET") {
        await route.fulfill({ json: { configured: true } });
      } else {
        await route.fallback();
      }
    });
    await page.goto(path);
    await page.getByLabel("Name", { exact: true }).fill("Test Visitor");
    await page.getByLabel("Email", { exact: true }).fill("visitor@example.com");
    await page
      .getByLabel("Message", { exact: true })
      .fill("A product engineering opportunity.");
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 502,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          message: "Your message could not be sent.",
        }),
      });
    });
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status")).toContainText("could not be sent");
    await expect(page.getByLabel("Message", { exact: true })).toHaveValue(
      "A product engineering opportunity.",
    );
    await page.unroute("**/api/contact");
    let release!: () => void;
    const pending = new Promise<void>((r) => (release = r));
    await page.route("**/api/contact", async (route) => {
      await pending;
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          ok: true,
          message: "Your message has been sent.",
        }),
      });
    });
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("button", { name: "Sending…" })).toBeDisabled();
    release();
    await expect(page.getByRole("status")).toContainText("has been sent");
    await expect(page.getByLabel("Message", { exact: true })).toHaveValue("");
  });
