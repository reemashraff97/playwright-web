export class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginNavLink = page.getByRole('link', { name: 'Signup / Login' });
    this.emailInput = page.locator('form[action="/login"] [name="email"]');
    this.passwordInput = page.locator('form[action="/login"] [name="password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.loggedInUser = page.locator('li:has-text("Logged in as Reem")');
  }

  async navigate() {
    await this.page.goto('https://www.automationexercise.com');
  }

  async login(email, password) {
    await this.loginNavLink.click();
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}