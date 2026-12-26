/**
 * Общие данные для UI-тестов.
 *
 * Демо-пользователь создаётся бэкендом при первом сидировании базы
 * (см. server/db/seed/demo.ts). Пароль у всех демо-пользователей одинаковый.
 */
export const DEMO_USER = {
  email: 'leliduk@yandex.ru',
  name: 'Olga',
  password: 'burger123',
} as const
