const { test, expect } = require('@playwright/test');

test('Neg_0001', async ({ page }) => {
  await page.goto('https://www.pixelssuite.com/chat-translator');

  await page.fill('textarea', 'mama oyata love karanawa');
  await page.click('button');

  const output = await page.locator('#output').textContent();
  expect(output).not.toBe('මම ඔයාට ආදරෙයි');
});
