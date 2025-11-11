import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'
import './Profile.css'

const Profile = () => {
  const navigate = useNavigate()
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  
  // Получаем пользователя из localStorage
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const handleTopUp = async (e) => {
    e.preventDefault()
    
    if (!user) {
      setMessage('❌ Пользователь не авторизован')
      return
    }

    const topUpAmount = parseInt(amount)
    if (!topUpAmount || topUpAmount <= 0) {
      setMessage('❌ Введите корректную сумму')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const newBalance = (user.balance || 0) + topUpAmount
      
      // Обновляем в базе
      const { data, error } = await supabase
        .from('users')
        .update({ balance: newBalance })
        .eq('id', user.id)
        .select()

      if (error) throw error
      
      // Обновляем в localStorage
      const updatedUser = { ...user, balance: newBalance }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      
      setMessage(`✅ Баланс пополнен на ${topUpAmount} руб.`)
      setAmount('')
      
      // Перезагружаем страницу чтобы обновился хедер
      setTimeout(() => window.location.reload(), 1000)
      
    } catch (error) {
      setMessage('❌ Ошибка при пополнении баланса')
    } finally {
      setLoading(false)
    }
  }

  const quickTopUp = (amount) => {
    setAmount(amount.toString())
  }

  if (!user) {
    return (
      <div className="profile">
        <div className="not-authorized">
          <h2>Необходимо авторизоваться</h2>
          <p>Пожалуйста, войдите в систему чтобы просмотреть профиль</p>
          <button onClick={() => navigate('/login')} className="auth-btn">
            Войти
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="profile">
      <div className="profile-container">
        <h1>Личный кабинет</h1>
        
        <div className="profile-info">
          <div className="info-card">
            <h2>Информация о пользователе</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="label">Имя:</span>
                <span className="value">{user.name}</span>
              </div>
              <div className="info-item">
                <span className="label">Email:</span>
                <span className="value">{user.email}</span>
              </div>
              <div className="info-item">
                <span className="label">Баланс:</span>
                <span className="value balance">{user.balance || 0} руб.</span>
              </div>
            </div>
          </div>

          <div className="balance-card">
            <h2>Пополнение баланса</h2>
            
            <div className="quick-topup">
              <p>Быстрое пополнение:</p>
              <div className="quick-buttons">
                {[100, 500, 1000, 2000].map(amount => (
                  <button
                    key={amount}
                    onClick={() => quickTopUp(amount)}
                    className="quick-btn"
                  >
                    +{amount} руб.
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleTopUp} className="topup-form">
              <div className="form-group">
                <label htmlFor="amount">Сумма пополнения (руб.):</label>
                <input
                  type="number"
                  id="amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="1"
                  max="100000"
                  required
                  disabled={loading}
                  placeholder="Введите сумму"
                />
              </div>
              
              <button 
                type="submit" 
                className="topup-btn"
                disabled={loading}
              >
                {loading ? 'Пополнение...' : 'Пополнить баланс'}
              </button>
            </form>

            {message && (
              <div className={`message ${message.includes('✅') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile