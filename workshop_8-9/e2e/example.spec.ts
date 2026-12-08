import { expect, test } from "@playwright/test";

test("перенаправляє на вхід із захищеного маршруту", async ({ page }) => {
  await page.goto("/contracts/new");
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole("heading", { name: "Вхід до кабінету" })).toBeVisible();
});

test("позначає порожні поля форми входу", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Увійти" }).click();
  await expect(page.getByText("Введіть коректну електронну адресу.")).toBeVisible();
  await expect(page.getByText("Введіть пароль.")).toBeVisible();
});
