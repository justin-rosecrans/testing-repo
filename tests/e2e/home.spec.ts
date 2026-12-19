import { expect, test } from "@playwright/test";

test("homepage is accessible by its heading and has the expected title", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page).toHaveTitle("ShieldUp Testing Repo");
  await expect(
    page.getByRole("heading", { level: 1, name: "ShieldUp Testing Repo" }),
  ).toBeVisible();
});
