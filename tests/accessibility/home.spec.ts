import { createRequire } from "node:module";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import type {
  Credentials,
  EvincedSDK,
  Issue,
  OfflineCredentials,
} from "evinced-web-sdk-types";

const require = createRequire(join(process.cwd(), "package.json"));

type EvincedModule = {
  EvincedSDK: new (page: Page) => Omit<EvincedSDK, "evAnalyze"> & {
    evAnalyze: () => Promise<Issue[]>;
  };
  setCredentials: (credentials: Credentials) => Promise<void>;
  setOfflineCredentials: (credentials: OfflineCredentials) => Promise<void>;
};

test("homepage has no Evinced accessibility issues", async ({ page }, testInfo) => {
  try {
    require.resolve("@evinced/js-playwright-sdk");
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "MODULE_NOT_FOUND"
    ) {
      throw new Error(
        "Install the private Evinced Playwright SDK before running accessibility tests (see README.md).",
        { cause: error },
      );
    }
    throw error;
  }

  const sdk: EvincedModule = require("@evinced/js-playwright-sdk");
  const serviceId = process.env.EVINCED_SERVICE_ID;
  const apiKey = process.env.EVINCED_API_KEY;
  const token = process.env.EVINCED_AUTH_TOKEN;

  if (!serviceId || (!apiKey && !token)) {
    throw new Error(
      "Set EVINCED_SERVICE_ID and either EVINCED_API_KEY or EVINCED_AUTH_TOKEN before running accessibility tests.",
    );
  }

  if (token) {
    await sdk.setOfflineCredentials({ serviceId, token });
  } else if (apiKey) {
    await sdk.setCredentials({ serviceId, secret: apiKey });
  }

  await page.goto("/");
  const evinced = new sdk.EvincedSDK(page);
  const issues = await evinced.evAnalyze();
  const report = testInfo.outputPath("evinced-report.html");
  await evinced.evSaveFile(issues, "html", report);

  await testInfo.attach("evinced-report", {
    path: report,
    contentType: "text/html",
  });
  expect(issues).toEqual([]);
});
