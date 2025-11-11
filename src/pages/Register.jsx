import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'
import { hashPassword } from '../utils/authUtils'
import './Register.css'

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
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
    
    if (formData.password !== formData.confirmPassword) {
      setMessage('❌ Пароли не совпадают!')
      return
    }

    // Проверка сложности пароля
    if (formData.password.length < 6) {
      setMessage('❌ Пароль должен содержать минимум 6 символов')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      // Хешируем пароль перед сохранением
      const hashedPassword = await hashPassword(formData.password)

      const { data, error } = await supabase
        .from('users')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            password_hash: hashedPassword, // Сохраняем хеш
            balance: 0,
            created_at: new Date().toISOString()
          }
        ])
        .select()

      if (error) throw error
      
      setMessage('✅ Регистрация прошла успешно!')
      setTimeout(() => navigate('/login'), 1500)
    } catch (error) {
      if (error.code === '23505') {
        setMessage('❌ Пользователь с таким email уже существует')
      } else {
        setMessage(`❌ Ошибка: ${error.message}`)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-main">
      <div className="register-container">
        <div className="register-card">
          <h2>Регистрация</h2>
          <form onSubmit={handleSubmit} className="register-form">
            <div className="form-group">
              <label htmlFor="name">Имя:</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name}
                onChange={handleChange}
                required 
                disabled={loading}
              />
            </div>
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
              <label htmlFor="password">Пароль (мин. 6 символов):</label>
              <input 
                type="password" 
                id="password" 
                name="password" 
                value={formData.password}
                onChange={handleChange}
                required 
                disabled={loading}
                minLength="6"
              />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Подтвердите пароль:</label>
              <input 
                type="password" 
                id="confirmPassword" 
                name="confirmPassword" 
                value={formData.confirmPassword}
                onChange={handleChange}
                required 
                disabled={loading}
                minLength="6"
              />
            </div>
            <button 
              type="submit" 
              className="register-btn"
              disabled={loading}
            >
              {loading ? 'Регистрация...' : 'Зарегистрироваться'}
            </button>
          </form>
          <div className="register-links">
            <p>Уже есть аккаунт? <a href="/login">Войдите</a></p>
          </div>
          {message && (
            <div className={`register-message ${message.includes('✅') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Register