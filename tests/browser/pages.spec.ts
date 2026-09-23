import { test, expect } from "@playwright/test";

test("Pages serves static assets and the contact Function without credentials", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Send message" }),
  ).toBeDisabled();
  const status = await request.get("/api/contact");
  expect(status.status()).toBe(200);
  expect(status.headers()["cache-control"]).toBe("no-store");
  expect(await status.json()).toEqual({ configured: false });
  const post = await request.post("/api/contact", {
    data: {
      name: "Test Visitor",
      email: "visitor@example.com",
      message: "A deployment smoke test.",
      website: "",
    },
  });
  expect(post.status()).toBe(503);
  const image = await request.get("/projects/rail.png");
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
  expect(
    await page
      .locator('img[src="/projects/rail.png"]')
      .evaluate(
        (img) =>
          (img as HTMLImageElement).complete &&
          (img as HTMLImageElement).naturalWidth > 0,
      ),
  ).toBe(true);
});
