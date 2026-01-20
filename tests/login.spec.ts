import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('User Login Flow Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  // CASE 1: Valid Credentials - Expected to PASS
  test('Successful login with valid credentials', async ({ page }) => {
    // Correct Credentials
    await loginPage.login('reemashraff97@gmail.com', 'password'); 

    await expect(loginPage.loggedInUser).toBeVisible(); 
    await expect(loginPage.loggedInUser).toContainText('Logged in as'); 
  });

  // CASE 2: Invalid Credentials - Expected to FAIL
  test('Login failure with incorrect credentials', async ({ page }) => {
    // Wrong credentials
    await loginPage.login('reemashraff97@gmail.com', 'WRONG_PASSWORD'); 

    await expect(loginPage.loggedInUser).toBeVisible(); 
  });
});