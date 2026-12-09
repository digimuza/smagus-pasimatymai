import { expect, test } from "@playwright/test";

test.describe("Landing page", () => {
	test("unauthenticated GET / returns 200 with page content", async ({ page }) => {
		const response = await page.goto("/");

		expect(response?.status()).toBe(200);
		await expect(page.locator("main")).toBeVisible();
	});

	test("loads and shows hero with CTA", async ({ page }) => {
		await page.goto("/en");

		await expect(page.getByText("Rediscover the one")).toBeVisible();

		const cta = page.getByRole("link", { name: /Start Playing/i }).first();
		await expect(cta).toBeVisible();
	});

	test("CTA links to audience selection", async ({ page }) => {
		await page.goto("/en");

		const cta = page.getByRole("link", { name: /Start Playing/i }).first();
		await cta.click();

		await expect(page).toHaveURL(/\/audience/);
	});

	test("shows FAQ section", async ({ page }) => {
		await page.goto("/en");

		await expect(page.getByText("Frequently asked questions")).toBeVisible();
	});

	test("shows value proposition section", async ({ page }) => {
		await page.goto("/en");

		await expect(page.getByText("Why Relationship Questions?")).toBeVisible();
	});

	test("shows social proof stats", async ({ page }) => {
		await page.goto("/en");

		await expect(page.getByText("questions in the deck")).toBeVisible();
	});

	test("LT locale loads at root", async ({ page }) => {
		await page.goto("/");

		await expect(page.getByText("Pažink savo")).toBeVisible();
	});
});
