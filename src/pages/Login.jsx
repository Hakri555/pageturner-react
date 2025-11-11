import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'
import { verifyPassword } from '../utils/authUtils'
import './Login.css'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      // Ищем пользователя по email
      const { data: user, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', formData.email)
        .single()

      if (error) {
        if (error.code === 'PGRST116') {
          setMessage('❌ Пользователь с таким email не найден')
        } else {
          throw error
        }
        return
      }

      if (!user) {
        setMessage('❌ Пользователь с таким email не найден')
        return
      }

      // Проверяем пароль
      const isPasswordValid = await verifyPassword(formData.password, user.password_hash)
      
      if (isPasswordValid) {
        // Убираем хеш пароля из данных пользователя
        const { password_hash, ...userWithoutPassword } = user
        localStorage.setItem('user', JSON.stringify(userWithoutPassword))
        setMessage('✅ Вход выполнен успешно!')
        setTimeout(() => navigate('/'), 1500)
      } else {
        setMessage('❌ Неверный пароль')
      }
    } catch (error) {
      setMessage(`❌ Ошибка: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-main">
      <div className="login-container">
        <div className="login-card">
          <h2>Вход в аккаунт</h2>
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}
                required 
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Пароль:</label>
              <input 
                type="password" 
                id="password" 
                name="password" 
                value={formData.password}
                onChange={handleChange}
                required 
                disabled={loading}
              />
            </div>
            <button 
              type="submit" 
              className="login-btn"
              disabled={loading}
            >
              {loading ? 'Вход...' : 'Войти'}
            </button>
          </form>
          <div className="login-links">
            <p>Нет аккаунта? <a href="/register">Зарегистрируйтесь</a></p>
          </div>
          {message && (
            <div className={`login-message ${message.includes('✅') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login