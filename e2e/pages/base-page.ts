import type { Locator, Page } from '@playwright/test'

/**
 * Базовый класс страницы: общая для всех страниц навигация в шапке.
 * Остальные Page Objects наследуются от него.
 */
export class BasePage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  // --- Page elements: элементы шапки ---

  get feedLink(): Locator {
    return this.page.getByRole('link', { name: 'Лента заказов' })
  }

  /**
   * Ссылка личного кабинета. Подпись меняется в зависимости от авторизации:
   * «Личный кабинет» до входа и имя пользователя после входа,
   * поэтому имя можно передать параметром.
   */
  profileLink(name: string = 'Личный кабинет'): Locator {
    return this.page.getByRole('link', { name })
  }

  // --- Actions: действия ---

  async goToFeed(): Promise<void> {
    await this.feedLink.click()
  }

  async goToProfile(name?: string): Promise<void> {
    await this.profileLink(name).click()
  }
}
