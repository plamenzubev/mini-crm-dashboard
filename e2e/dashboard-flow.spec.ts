import { test, expect } from "@playwright/test";

test("unauthenticated users are redirected to login", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/login$/);
});

test("logging in leads to the dashboard with KPIs and charts", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel(/email/i).fill("demo@robotnici.bg");
  await page.getByLabel(/password/i).fill("password123");
  await page.getByRole("button", { name: /sign in/i }).click();

  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByText("Total revenue")).toBeVisible();
  await expect(page.locator("svg").first()).toBeVisible();
});

test("customers table can be searched and filtered", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel(/email/i).fill("demo@robotnici.bg");
  await page.getByLabel(/password/i).fill("password123");
  await page.getByRole("button", { name: /sign in/i }).click();
  await page.waitForURL(/\/dashboard$/);

  await page.getByRole("link", { name: "Customers" }).click();
  await expect(page).toHaveURL(/\/customers$/);
  await expect(page.locator("table")).toBeVisible();

  const rowCountBefore = await page.locator("table tbody tr").count();
  expect(rowCountBefore).toBeGreaterThan(0);

  await page.getByPlaceholder(/search by name, company or email/i).fill("zzzznomatch");
  await expect(page.getByText(/no customers match your filters/i)).toBeVisible();
});
