import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'
import CartItem from '../components/CartItem'
import './Cart.css'

const Cart = () => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getCartTotal 
  } = useCart()
  
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handlePurchase = async () => {
    const user = JSON.parse(localStorage.getItem('user') || 'null')
    
    if (!user) {
      alert('Для покупки необходимо войти в систему')
      navigate('/login')
      return
    }

    const totalAmount = getCartTotal()
    
    if (totalAmount === 0) {
      setMessage('❌ Корзина пуста')
      return
    }

    // Проверяем достаточно ли денег на счете
    if ((user.balance || 0) < totalAmount) {
      setMessage('❌ Недостаточно средств на счете')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      // Вычисляем новый баланс
      const newBalance = (user.balance || 0) - totalAmount
      
      // Обновляем баланс в базе данных
      const { data, error } = await supabase
        .from('users')
        .update({ balance: newBalance })
        .eq('id', user.id)
        .select()

      if (error) throw error

      // Обновляем пользователя в localStorage
      const updatedUser = { ...user, balance: newBalance }
      localStorage.setItem('user', JSON.stringify(updatedUser))

      // Здесь можно добавить логику сохранения заказа в историю
      
      // Очищаем корзину
      clearCart()
      
      setMessage(`✅ Покупка успешно совершена! Списано ${totalAmount} руб.`)
      
      // Перезагружаем страницу чтобы обновился баланс в хедере
      setTimeout(() => {
        window.location.reload()
      }, 2000)
      
    } catch (error) {
      console.error('Purchase error:', error)
      setMessage('❌ Ошибка при совершении покупки')
    } finally {
      setLoading(false)
    }
  }

  const getCurrentUserBalance = () => {
    const user = JSON.parse(localStorage.getItem('user') || 'null')
    return user?.balance || 0
  }

  const canPurchase = () => {
    const userBalance = getCurrentUserBalance()
    const totalAmount = getCartTotal()
    return userBalance >= totalAmount && totalAmount > 0
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <div className="cart-container">
          <h1>🛒 Корзина покупок</h1>
          <div className="empty-cart">
            <p>Ваша корзина пуста</p>
            <button onClick={() => navigate('/')} className="browse-btn">
              Перейти к покупкам
            </button>
          </div>
        </div>
      </div>
    )
  }

  const userBalance = getCurrentUserBalance()
  const totalAmount = getCartTotal()
  const hasEnoughMoney = canPurchase()

  return (
    <div className="cart">
      <div className="cart-container">
        <div className="cart-header">
          <h1>🛒 Корзина покупок</h1>
          <button onClick={clearCart} className="clear-cart-btn">
            Очистить корзину
          </button>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <div className="cart-summary">
            <h2>Оформление заказа</h2>
            
            <div className="summary-details">
              <div className="summary-row">
                <span>Товаров:</span>
                <span>{cartItems.reduce((total, item) => total + item.quantity, 0)} шт.</span>
              </div>
              <div className="summary-row">
                <span>Общая стоимость:</span>
                <span className="total-price">{totalAmount} руб.</span>
              </div>
              
              <div className="summary-row balance-info">
                <span>Ваш баланс:</span>
                <span className={`user-balance ${hasEnoughMoney ? 'sufficient' : 'insufficient'}`}>
                  {userBalance} руб.
                </span>
              </div>
              
              {!hasEnoughMoney && totalAmount > 0 && (
                <div className="insufficient-funds">
                  ❌ Недостаточно средств. Не хватает {totalAmount - userBalance} руб.
                </div>
              )}
            </div>
            
            <button 
              onClick={handlePurchase} 
              className={`purchase-btn ${!hasEnoughMoney ? 'disabled' : ''}`}
              disabled={!hasEnoughMoney || loading}
            >
              {loading ? 'Обработка...' : `Купить за ${totalAmount} руб.`}
            </button>
            
            {!hasEnoughMoney && (
              <button 
                onClick={() => navigate('/profile')} 
                className="topup-btn"
              >
                Пополнить баланс
              </button>
            )}
            
            <button onClick={() => navigate('/')} className="continue-shopping">
              Продолжить покупки
            </button>

            {message && (
              <div className={`purchase-message ${message.includes('✅') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart