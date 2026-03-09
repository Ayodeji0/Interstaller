import { Before, After, BeforeAll, AfterAll, Status } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from '@playwright/test';

let browser: Browser;
let context: BrowserContext;
let page: Page;

BeforeAll(async function () {
  browser = await chromium.launch({ headless: false });
});

Before(async function () {
  context = await browser.newContext({
    baseURL: 'https://app-v3.sandbox.marketplace.papss.com',
    viewport: { width: 1280, height: 800 }
  });
  page = await context.newPage();
  this.page = page;
});

After(async function ({ pickle, result }) {
  if (result?.status === Status.FAILED) {
    const screenshot = await page.screenshot({ path: `test-results/screenshots/${pickle.name}.png` });
    this.attach(screenshot, 'image/png');
  }
  await page.close();
  await context.close();
});

AfterAll(async function () {
  await browser.close();
});