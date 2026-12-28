import type { Locator } from '@playwright/test'
import { BasePage } from './base-page'

/** Личный кабинет — страница профиля. */
export class ProfilePage extends BasePage {
  // --- Page elements ---

  get nameInput(): Locator {
    return this.page.locator('input[name="name"]')
  }
}
