const { test, expect } = require('@playwright/test');

test('Locators', async ({ page }) => {

await page.goto('https://www.way2automation.com/automationpracticesite1.html');

await page.getByText('Practice Elements').first().click();
await page.waitForTimeout(1000);
// await page.close()

await page.mouse.wheel(0, 250);


await page.fill('#full-name','Vignesh')
await page.waitForTimeout(2000);

await page.mouse.wheel(0, -400);


await page.fill("//input[@placeholder='test@example.com']", 'vickyrajaidp@gmail.com');
await page.waitForTimeout(2000);

await page.fill("//input[@placeholder='••••••••']", 'vickyrajaidp@gmail.com');
await page.waitForTimeout(2000);


await page.click("input[value='female']")
await page.waitForTimeout(2000);

await page.click("body > section:nth-child(4) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(4) > div:nth-child(2) > label:nth-child(1) > input:nth-child(1)")
await page.waitForTimeout(2000);

await page.click("body > section:nth-child(4) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(4) > div:nth-child(2) > label:nth-child(2) > input:nth-child(1)")
await page.waitForTimeout(2000);  

// // Define slider locator
// const slider = page.locator('#demo-slider');

// // Set value
// await slider.fill('300');

const slider = page.locator('#demo-slider');

// Set max value
await slider.fill('500');

await page.waitForTimeout(2000);

const source = page.locator("body > section:nth-child(4) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)");

const target = page.locator("div[id='drop-target']");

await source.dragTo(target);
await page.waitForTimeout(2000);

await page.mouse.wheel(0, 250);

await page.click("button[class='bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl text-sm font-medium']")
await page.waitForTimeout(2000);

await expect(page.getByText('Success!')).toBeVisible();

await page.getByRole('button', { name: 'Close Modal' }).click();


await page.click("button[class='bg-teal-100 hover:bg-teal-200 text-teal-700 px-6 py-3 rounded-2xl text-sm font-medium']")
await page.waitForTimeout(4000);

await page.close()

});