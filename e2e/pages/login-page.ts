import type { Locator } from '@playwright/test'
import { BasePage } from './base-page'

/** Страница входа. */
export class LoginPage extends BasePage {
  // --- Page elements ---

  get emailInput(): Locator {
    return this.page.locator('input[name="email"]')
  }

  get passwordInput(): Locator {
    return this.page.locator('input[name="password"]')
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Войти' })
  }

  // --- Actions ---

  async open(): Promise<void> {
    await this.page.goto('/login')
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email)
    await this.passwordInput.fill(password)
    await this.submitButton.click()
  }
}
