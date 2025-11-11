import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Header.css'

const Header = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { getCartItemsCount } = useCart()
  
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/')
    window.location.reload()
  }

  return (
    <header className="header">
      <Link to="/" className="logo">
        <img src="/images/logo/bookLogo.png" alt="Логотип PageTurner" width="225" />
      </Link>
      <nav className="nav">
        <Link 
          to="/" 
          className={location.pathname === '/' ? 'active' : ''}
        >
          Каталог
        </Link>
        
        {user ? (
          <>
            <Link 
              to="/profile" 
              className={location.pathname === '/profile' ? 'active' : ''}
            >
              👤 {user.name} ({user.balance || 0} руб.)
            </Link>
            <Link 
              to="/cart" 
              className={location.pathname === '/cart' ? 'active' : ''}
            >
              🛒 Корзина {getCartItemsCount() > 0 && `(${getCartItemsCount()})`}
            </Link>
            <button onClick={handleLogout} className="logout-btn">
              Выйти
            </button>
          </>
        ) : (
          <>
            <Link 
              to="/login" 
              className={location.pathname === '/login' ? 'active' : ''}
            >
              Вход
            </Link>
            <Link 
              to="/register" 
              className={location.pathname === '/register' ? 'active' : ''}
            >
              Регистрация
            </Link>
            <Link 
              to="/cart" 
              className={location.pathname === '/cart' ? 'active' : ''}
            >
              🛒 Корзина {getCartItemsCount() > 0 && `(${getCartItemsCount()})`}
            </Link>
          </>
        )}
      </nav>
    </header>
  )
}

export default Header