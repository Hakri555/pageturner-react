import bcrypt from 'bcryptjs'

// Количество раундов соли (чем больше - тем безопаснее, но медленнее)
const SALT_ROUNDS = 12

/**
 * Хеширует пароль
 */
export const hashPassword = async (password) => {
  try {
    const salt = await bcrypt.genSalt(SALT_ROUNDS)
    const hashedPassword = await bcrypt.hash(password, salt)
    return hashedPassword
  } catch (error) {
    throw new Error('Ошибка при хешировании пароля')
  }
}

/**
 * Проверяет пароль с хешем
 */
export const verifyPassword = async (password, hashedPassword) => {
  try {
    const isValid = await bcrypt.compare(password, hashedPassword)
    return isValid
  } catch (error) {
    throw new Error('Ошибка при проверке пароля')
  }
}

/**
 * Генерирует случайный пароль (для тестов)
 */
export const generateRandomPassword = (length = 12) => {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'
  let password = ''
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length))
  }
  return password
}