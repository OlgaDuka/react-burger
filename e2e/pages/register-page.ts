import type { Locator } from '@playwright/test'
import { BasePage } from './base-page'

/** Страница регистрации. */
export class RegisterPage extends BasePage {
  // --- Page elements ---

  get nameInput(): Locator {
    return this.page.locator('input[name="name"]')
  }

  get emailInput(): Locator {
    return this.page.locator('input[name="email"]')
  }

  get passwordInput(): Locator {
    return this.page.locator('input[name="password"]')
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Зарегистрироваться' })
  }

  // --- Actions ---

  async open(): Promise<void> {
    await this.page.goto('/register')
  }

  async register(name: string, email: string, password: string): Promise<void> {
    await this.nameInput.fill(name)
    await this.emailInput.fill(email)
    await this.passwordInput.fill(password)
    await this.submitButton.click()
  }
}
