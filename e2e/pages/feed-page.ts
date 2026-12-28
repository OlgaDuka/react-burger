import type { Locator } from '@playwright/test'
import { BasePage } from './base-page'

/** Лента заказов. */
export class FeedPage extends BasePage {
  // --- Page elements ---

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'Лента заказов' })
  }

  /** Номера заказов вида #12345. */
  get orderNumbers(): Locator {
    return this.page.getByText(/^#\d+$/)
  }
}
