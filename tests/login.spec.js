// @ts-check
import { test, expect } from '@playwright/test';
import { LoginLocators } from '../locators/LoginLocators';
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig';
import { LoginPage } from '../pages/LoginPage';

test('Demo Ecom Test', async ({ page }) => {

  const loginPage = new LoginPage(page)
  await page.goto(BASE_URL);
  await loginPage.login(USERNAME,PASSWORD)
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
});


