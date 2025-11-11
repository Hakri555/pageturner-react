import React from 'react'
import './CartItem.css'

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const handleQuantityChange = (newQuantity) => {
    onUpdateQuantity(item.id, newQuantity)
  }

  const handleRemove = () => {
    onRemove(item.id)
  }

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img 
          src={item.cover} 
          alt={item.title}
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/80x120/800080/FFFFFF?text=${encodeURIComponent(item.title.substring(0, 10))}`
          }}
        />
      </div>
      
      <div className="cart-item-info">
        <h3 className="cart-item-title">{item.title}</h3>
        <p className="cart-item-author">{item.author}</p>
        <p className="cart-item-price">{item.price} руб.</p>
      </div>
      
      <div className="cart-item-controls">
        <div className="quantity-controls">
          <button 
            onClick={() => handleQuantityChange(item.quantity - 1)}
            className="quantity-btn"
            disabled={item.quantity <= 1}
          >
            -
          </button>
          <span className="quantity">{item.quantity}</span>
          <button 
            onClick={() => handleQuantityChange(item.quantity + 1)}
            className="quantity-btn"
          >
            +
          </button>
        </div>
        
        <div className="cart-item-total">
          {item.price * item.quantity} руб.
        </div>
        
        <button 
          onClick={handleRemove}
          className="remove-btn"
        >
          🗑️ Удалить
        </button>
      </div>
    </div>
  )
}

export default CartItem