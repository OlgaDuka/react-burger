import { expect, type Locator } from '@playwright/test'
import { BasePage } from './base-page'

/** Главная страница — конструктор бургера. */
export class HomePage extends BasePage {
  // --- Page elements ---

  get ingredientCards(): Locator {
    return this.page.getByTestId('ingredient-card')
  }

  get modal(): Locator {
    return this.page.getByTestId('modal-overlay')
  }

  get modalClose(): Locator {
    return this.page.getByTestId('modal-close')
  }

  get bunTab(): Locator {
    return this.page.locator('.tab', { hasText: 'Булки' })
  }

  get sauceTab(): Locator {
    return this.page.locator('.tab', { hasText: 'Соусы' })
  }

  get mainTab(): Locator {
    return this.page.locator('.tab', { hasText: 'Начинки' })
  }

  // --- Actions ---

  async open(): Promise<void> {
    await this.page.goto('/')
    // Дожидаемся, пока с бэкенда подтянутся ингредиенты.
    await expect(this.ingredientCards.first()).toBeVisible({ timeout: 30_000 })
  }

  async getIngredientName(index = 0): Promise<string> {
    return (await this.ingredientCards.nth(index).locator('p').last().innerText()).trim()
  }

  async openIngredient(index = 0): Promise<void> {
    await this.ingredientCards.nth(index).click()
  }

  async clickSauceTab(): Promise<void> {
    await this.sauceTab.click()
  }

  async clickMainTab(): Promise<void> {
    await this.mainTab.click()
  }
}
