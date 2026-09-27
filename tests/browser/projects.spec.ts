import { test, expect } from "@playwright/test";
import { projects } from "../../lib/content";

for (const width of [360, 768, 1024, 1440]) {
  test(`Rail navigation and layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const link = page.getByRole("link", { name: "Explore case study" });
    await expect(link).toHaveCount(1);
    await link.focus();
    await expect(link).toBeFocused();
    expect(await link.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe(
      "solid",
    );
    await link.press("Enter");
    await expect(page).toHaveURL(/\/rail$/);
    await page.reload();
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(
      "Building fintech applications at Rail",
    );
    await expect(page.locator("article h2")).toHaveCount(5);
    const applications = page.locator("section").filter({
      has: page.getByRole("heading", {
        name: "Three applications, one product ecosystem",
      }),
    });
    const headings = applications.locator("h3");
    await expect(headings).toHaveText([
      "Management UI",
      "Onboarding UI",
      "Internal Admin UI",
    ]);
    const boxes = await headings.evaluateAll((els) =>
      els.map((el) => {
        const { x, y } = el.getBoundingClientRect();
        return { x, y };
      }),
    );
    if (width >= 1024) {
      expect(boxes[0].y).toBe(boxes[1].y);
      expect(boxes[1].y).toBe(boxes[2].y);
      expect(boxes[0].x).toBeLessThan(boxes[1].x);
    } else {
      expect(boxes[0].x).toBe(boxes[1].x);
      expect(boxes[0].y).toBeLessThan(boxes[1].y);
    }
    const tags = page.getByRole("list", { name: "Project technologies" });
    await expect(tags).toHaveCount(1);
    await expect(tags.locator("li")).toHaveText(
      projects.find((p) => p.id === "rail")!.stack,
    );
    await expect(
      page
        .locator("section")
        .filter({
          has: page.getByRole("heading", {
            name: "Technical execution",
            exact: true,
          }),
        })
        .getByRole("list"),
    ).toHaveCount(1);
    await expect(tags.locator("li").first()).toHaveCSS(
      "color",
      "rgb(23, 23, 23)",
    );
    await expect(tags.locator("li").first()).toHaveCSS("font-size", "12px");
    await expect(
      page.locator("nav").getByRole("link", { name: "Work", exact: true }),
    ).toHaveAttribute("href", "/#projects");
    await expect(
      page.locator("nav").getByRole("link", { name: "Let’s talk" }),
    ).toHaveAttribute("href", "#contact");
    await expect(page).toHaveTitle(
      "Building fintech applications at Rail | Andrii Sulzhyk",
    );
    const canonical = page.locator('link[rel="canonical"]');
    if (await canonical.count())
      await expect(canonical).toHaveAttribute("href", /\/rail$/);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: `test-results/rail-${width}.png`,
      fullPage: true,
    });
    await page.getByRole("link", { name: "Back to selected work" }).click();
    await expect(page).toHaveURL(/\/#projects$/);
    await expect(
      page.getByRole("heading", { name: "Selected work", exact: true }),
    ).toBeInViewport();
  });
}

test("Rail opens directly with the shared contact form", async ({ page }) => {
  await page.route("**/api/contact", (route) =>
    route.fulfill({ json: { configured: false } }),
  );
  const response = await page.goto("/rail");
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("button", { name: "Send message" }),
  ).toBeDisabled();
  await expect(
    page.getByText("The form is temporarily unavailable."),
  ).toBeVisible();
});
