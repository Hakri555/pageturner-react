import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'
import { supabase } from '../utils/supabaseClient'


const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }


const handleSubmit = async (e) => {
  e.preventDefault()
  
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', formData.email)
      .eq('password', formData.password)
      .single()

    if (error) throw error
    
    if (data) {
      setMessage('Вход выполнен успешно!')
      localStorage.setItem('user', JSON.stringify(data))
      setTimeout(() => navigate('/'), 1000)
    } else {
      setMessage('Неверный email или пароль')
    }
  } catch (error) {
    setMessage('Ошибка при входе: ' + error.message)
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
              />
            </div>
            <button type="submit" className="login-btn">Войти</button>
          </form>
          <div className="login-links">
            <p>Нет аккаунта? <Link to="/register">Зарегистрируйтесь</Link></p>
          </div>
          {message && <div className="login-message">{message}</div>}
        </div>
      </div>
    </div>
  )
}

export default Login