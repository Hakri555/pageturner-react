import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

const Header = () => {
  const location = useLocation()

  return (
    <header className="header">
      <Link to="/" className="logo">
        <img src="/bookLogo.png" alt="Логотип PageTurner" width="225" />
      </Link>
      <nav className="nav">
        <Link 
          to="/" 
          className={location.pathname === '/' ? 'active' : ''}
        >
          Каталог
        </Link>
        <Link 
          to="/login" 
          className={location.pathname === '/login' ? 'active' : ''}
          id="login-link"
        >
          Вход
        </Link>
        <Link 
          to="/cart" 
          className={location.pathname === '/cart' ? 'active' : ''}
          id="cart-link"
        >
          Корзина
        </Link>
      </nav>
    </header>
  )
}

export default Header