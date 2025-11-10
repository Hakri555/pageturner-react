import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Register.css'
import { supabase } from '../utils/supabaseClient'


const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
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
  
  if (formData.password !== formData.confirmPassword) {
    setMessage('Пароли не совпадают!')
    return
  }

  try {
    const { data, error } = await supabase
      .from('users')
      .insert([
        {
          email: formData.email,
          password: formData.password, // В реальном приложении хэшируйте пароли!
          name: formData.name
        }
      ])
      .select()

    if (error) throw error
    
    setMessage('Регистрация прошла успешно!')
    setTimeout(() => navigate('/login'), 1000)
  } catch (error) {
    setMessage('Ошибка при регистрации: ' + error.message)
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
            <div className="form-group">
              <label htmlFor="confirmPassword">Подтвердите пароль:</label>
              <input 
                type="password" 
                id="confirmPassword" 
                name="confirmPassword" 
                value={formData.confirmPassword}
                onChange={handleChange}
                required 
              />
            </div>
            <button type="submit" className="register-btn">Зарегистрироваться</button>
          </form>
          <div className="register-links">
            <p>Уже есть аккаунт? <Link to="/login">Войдите</Link></p>
          </div>
          {message && <div className="register-message">{message}</div>}
        </div>
      </div>
    </div>
  )
}

export default Register