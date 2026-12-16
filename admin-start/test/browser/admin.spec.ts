import { test, expect } from "@playwright/test";

test("dashboard hydration, URL filters, pagination and theme", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Tổng quan", exact: true })).toBeVisible();
  await expect(page.getByText("Doraemon — Bộ truyện ngắn", { exact: true })).toBeVisible();
  await page.screenshot({ path: "test-results/admin-start-dashboard.png", fullPage: true });
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Tất cả sản phẩm", exact: true })
    .click();
  await page.getByLabel("Tìm kiếm sản phẩm").fill("Conan");
  await page.getByRole("button", { name: "Áp dụng" }).click();
  await expect(page).toHaveURL(/q=Conan/);
  await expect(page.getByText("Thám tử lừng danh Conan", { exact: true })).toBeVisible();
  await expect(page.getByText("Mô hình Totoro", { exact: true })).toHaveCount(0);
  await page.reload();
  await expect(page.getByLabel("Tìm kiếm sản phẩm")).toHaveValue("Conan");
  await page.getByRole("link", { name: "Đặt lại" }).click();
  await page.getByRole("link", { name: "Trang sau" }).click();
  await expect(page).toHaveURL(/page=2/);
  await page.getByRole("navigation").getByRole("link", { name: "Giao diện" }).click();
  await page.getByRole("button", { name: "Tối", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-mantine-color-scheme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-mantine-color-scheme", "dark");
  await page.getByRole("button", { name: "Sáng", exact: true }).click();
  expect(errors).toEqual([]);
});
test("mobile menu and layout", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Mở menu điều hướng" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Tất cả sản phẩm", exact: true })
    .click();
  await expect(page.getByRole("heading", { name: "Sản phẩm", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
});

test("CRM frame dimensions and original customizer layouts persist", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const frame = page.locator('[data-theme-style="standard"]');
  const sidebar = page.locator("aside[data-template-region]");
  const toolbar = page.locator("header[data-template-region]");
  await expect(frame).toHaveAttribute("data-layout", "sidebar");
  expect((await sidebar.boundingBox())?.width).toBe(216);
  expect((await toolbar.boundingBox())?.height).toBe(48);
  await page.getByRole("button", { name: "Thu gọn menu", exact: true }).click();
  await expect(frame).toHaveAttribute("data-layout", "compact");
  await expect.poll(async () => (await sidebar.boundingBox())?.width).toBe(96);
  await page.reload();
  await expect(frame).toHaveAttribute("data-layout", "compact");
  await page.getByRole("button", { name: "Tùy chỉnh giao diện", exact: true }).click();
  const customizer = page.getByRole("dialog", { name: "Tùy chỉnh giao diện" });
  await customizer.getByRole("button", { name: "Menu ngang", exact: true }).click();
  await expect(frame).toHaveAttribute("data-layout", "horizontal");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Menu quản trị" })).toBeVisible();
  await page.getByRole("button", { name: "Tùy chỉnh giao diện", exact: true }).click();
  await customizer.getByRole("button", { name: "Header toàn chiều rộng", exact: true }).click();
  await expect(frame).toHaveAttribute("data-layout", "mixed");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Thu gọn menu", exact: true }).click();
  await expect(frame).toHaveAttribute("data-layout", "mixed");
  await expect.poll(async () => (await sidebar.boundingBox())?.width).toBe(96);
  await page.getByRole("button", { name: "Tùy chỉnh giao diện", exact: true }).click();
  await customizer.getByRole("button", { name: "Màu sắc & giao diện", exact: true }).click();
  await customizer.getByText("Tối", { exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-template-mode", "dark");
  await page.screenshot({ path: "test-results/crm-customizer-dark.png", fullPage: true });
  await customizer.getByRole("button", { name: "Khôi phục mặc định", exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(frame).toHaveAttribute("data-layout", "sidebar");
  await expect(page.locator("html")).toHaveAttribute("data-template-mode", "light");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog", { name: "Tìm kiếm nhanh" })).toBeVisible();
  await page.getByLabel("Tìm trang quản trị").fill("Tất cả");
  await page
    .getByRole("dialog", { name: "Tìm kiếm nhanh" })
    .getByRole("link", { name: "Tất cả sản phẩm" })
    .click();
  await expect(page.getByRole("heading", { name: "Sản phẩm", exact: true })).toBeVisible();
  await page.screenshot({ path: "test-results/crm-products.png", fullPage: true });
});
