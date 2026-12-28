import { expect, test } from '@playwright/test'
import { DEMO_USER } from './constants'
import { HomePage } from './pages/home-page'
import { LoginPage } from './pages/login-page'
import { RegisterPage } from './pages/register-page'
import { ProfilePage } from './pages/profile-page'
import { FeedPage } from './pages/feed-page'

test.describe('Конструктор бургера — карточка ингредиента', () => {
  test('клик по карточке открывает модальное окно с деталями, крестик — закрывает', async ({ page }) => {
    const home = new HomePage(page)
    await home.open()

    const ingredientName = await home.getIngredientName()
    await home.openIngredient()

    // Ожидаемый результат: открылось модальное окно с заголовком и именем ингредиента.
    await expect(home.modal.getByText('Детали ингредиента')).toBeVisible()
    await expect(home.modal.getByText(ingredientName)).toBeVisible()

    await home.modalClose.click()

    // Ожидаемый результат: модальное окно закрылось.
    await expect(home.modal.getByText('Детали ингредиента')).toHaveCount(0)
  })
})

test.describe('Конструктор бургера — вкладки ингредиентов', () => {
  test('клик по вкладке «Соусы» и «Начинки» делает их активными', async ({ page }) => {
    const home = new HomePage(page)
    await home.open()

    // Изначально активна вкладка «Булки».
    await expect(home.bunTab).toHaveClass(/tab_type_current/)

    // Ожидаемый результат: после клика активна вкладка «Соусы», «Булки» — нет.
    await home.clickSauceTab()
    await expect(home.sauceTab).toHaveClass(/tab_type_current/)
    await expect(home.bunTab).not.toHaveClass(/tab_type_current/)

    // Ожидаемый результат: после клика активна вкладка «Начинки», «Соусы» — нет.
    await home.clickMainTab()
    await expect(home.mainTab).toHaveClass(/tab_type_current/)
    await expect(home.sauceTab).not.toHaveClass(/tab_type_current/)
  })
})

test.describe('Лента заказов', () => {
  test('переход из шапки открывает страницу со списком заказов', async ({ page }) => {
    const home = new HomePage(page)
    await home.open()

    await home.goToFeed()
    const feed = new FeedPage(page)

    // Ожидаемый результат: адрес изменился на /feed и виден заголовок «Лента заказов».
    await expect(page).toHaveURL(/\/feed$/)
    await expect(feed.heading).toBeVisible()

    // Ожидаемый результат: в ленте отображается хотя бы один заказ (номер вида #12345).
    await expect(feed.orderNumbers.first()).toBeVisible({ timeout: 15_000 })
  })
})

test.describe('Регистрация', () => {
  test('новый пользователь после регистрации попадает на страницу входа', async ({ page }) => {
    const register = new RegisterPage(page)
    await register.open()

    // Уникальный email, чтобы регистрацию можно было прогонять повторно.
    const uniqueEmail = `tester_${Date.now()}@example.com`
    await register.register('Тестовый Космонавт', uniqueEmail, 'burger123')

    // Ожидаемый результат: успешная регистрация приводит к редиректу на /login.
    await expect(page).toHaveURL(/\/login$/)
  })
})

test.describe('Вход в личный кабинет', () => {
  test('демо-пользователь входит и видит своё имя в шапке и в профиле', async ({ page }) => {
    const login = new LoginPage(page)
    await login.open()
    await login.login(DEMO_USER.email, DEMO_USER.password)

    // Ожидаемый результат: в шапке вместо «Личный кабинет» появляется имя пользователя.
    await expect(login.profileLink(DEMO_USER.name)).toBeVisible({ timeout: 15_000 })

    await login.goToProfile(DEMO_USER.name)
    const profile = new ProfilePage(page)

    // Ожидаемый результат: личный кабинет открывается, а поле «Имя» содержит имя пользователя.
    await expect(page).toHaveURL(/\/profile/)
    await expect(profile.nameInput).toHaveValue(DEMO_USER.name)
  })
})
