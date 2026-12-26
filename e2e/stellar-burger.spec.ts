import { expect, test, type Page } from '@playwright/test'
import { DEMO_USER } from './constants'

/**
 * Вспомогательная функция: открыть главную страницу и дождаться, пока
 * с бэкенда подтянутся ингредиенты (без них конструктор пустой).
 */
async function openHomeAndWaitForIngredients(page: Page): Promise<void> {
  await page.goto('/')
  await expect(page.getByTestId('ingredient-card').first()).toBeVisible({ timeout: 30_000 })
}

test.describe('Конструктор бургера — карточка ингредиента', () => {
  test('клик по карточке открывает модальное окно с деталями, крестик — закрывает', async ({ page }) => {
    await openHomeAndWaitForIngredients(page)

    const firstCard = page.getByTestId('ingredient-card').first()
    const ingredientName = (await firstCard.locator('p').last().innerText()).trim()

    await firstCard.click()

    const modal = page.getByTestId('modal-overlay')

    // Ожидаемый результат: открылось модальное окно с заголовком и именем ингредиента.
    await expect(modal.getByText('Детали ингредиента')).toBeVisible()
    await expect(modal.getByText(ingredientName)).toBeVisible()

    await page.getByTestId('modal-close').click()

    // Ожидаемый результат: модальное окно закрылось.
    await expect(modal.getByText('Детали ингредиента')).toHaveCount(0)
  })
})

test.describe('Конструктор бургера — вкладки ингредиентов', () => {
  test('клик по вкладке «Соусы» и «Начинки» делает их активными', async ({ page }) => {
    await openHomeAndWaitForIngredients(page)

    const bunTab = page.locator('.tab', { hasText: 'Булки' })
    const sauceTab = page.locator('.tab', { hasText: 'Соусы' })
    const mainTab = page.locator('.tab', { hasText: 'Начинки' })

    // Изначально активна вкладка «Булки».
    await expect(bunTab).toHaveClass(/tab_type_current/)

    // Ожидаемый результат: после клика активна вкладка «Соусы», «Булки» — нет.
    await sauceTab.click()
    await expect(sauceTab).toHaveClass(/tab_type_current/)
    await expect(bunTab).not.toHaveClass(/tab_type_current/)

    // Ожидаемый результат: после клика активна вкладка «Начинки», «Соусы» — нет.
    await mainTab.click()
    await expect(mainTab).toHaveClass(/tab_type_current/)
    await expect(sauceTab).not.toHaveClass(/tab_type_current/)
  })
})

test.describe('Лента заказов', () => {
  test('переход из шапки открывает страницу со списком заказов', async ({ page }) => {
    await openHomeAndWaitForIngredients(page)

    await page.getByRole('link', { name: 'Лента заказов' }).click()

    // Ожидаемый результат: адрес изменился на /feed и виден заголовок «Лента заказов».
    await expect(page).toHaveURL(/\/feed$/)
    await expect(page.getByRole('heading', { name: 'Лента заказов' })).toBeVisible()

    // Ожидаемый результат: в ленте отображается хотя бы один заказ (номер вида #12345).
    await expect(page.getByText(/^#\d+$/).first()).toBeVisible({ timeout: 15_000 })
  })
})

test.describe('Регистрация', () => {
  test('новый пользователь после регистрации попадает на страницу входа', async ({ page }) => {
    // Уникальный email, чтобы регистрацию можно было прогонять повторно.
    const uniqueEmail = `tester_${Date.now()}@example.com`

    await page.goto('/register')

    // Поля формы ищем по атрибуту name: компоненты UI-кита рисуют подписи
    // отдельным элементом, а не placeholder-атрибутом инпута.
    await page.locator('input[name="name"]').fill('Тестовый Космонавт')
    await page.locator('input[name="email"]').fill(uniqueEmail)
    await page.locator('input[name="password"]').fill('burger123')
    await page.getByRole('button', { name: 'Зарегистрироваться' }).click()

    // Ожидаемый результат: успешная регистрация приводит к редиректу на /login.
    await expect(page).toHaveURL(/\/login$/)
  })
})

test.describe('Вход в личный кабинет', () => {
  test('демо-пользователь входит и видит своё имя в шапке и в профиле', async ({ page }) => {
    await page.goto('/login')

    await page.locator('input[name="email"]').fill(DEMO_USER.email)
    await page.locator('input[name="password"]').fill(DEMO_USER.password)
    await page.getByRole('button', { name: 'Войти' }).click()

    // Ожидаемый результат: в шапке вместо «Личный кабинет» появляется имя пользователя.
    const profileLink = page.getByRole('link', { name: DEMO_USER.name })
    await expect(profileLink).toBeVisible({ timeout: 15_000 })

    // Ожидаемый результат: личный кабинет открывается, а поле «Имя» содержит имя пользователя.
    await profileLink.click()
    await expect(page).toHaveURL(/\/profile/)
    await expect(page.locator('input[name="name"]')).toHaveValue(DEMO_USER.name)
  })
})
