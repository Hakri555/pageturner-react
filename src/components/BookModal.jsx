import React from 'react'
import { useCart } from '../context/CartContext'
import './BookModal.css'

const BookModal = ({ book, isOpen, onClose }) => {
  const { addToCart } = useCart()

  if (!isOpen || !book) return null

  const handleAddToCart = () => {
    addToCart(book)
    alert(`Книга "${book.title}" добавлена в корзину!`)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close" onClick={onClose}>&times;</span>
        
        <div className="modal-book-details">
          <div className="modal-book-header">
            <img 
              src={book.cover} 
              alt={book.title}
              className="modal-book-cover"
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/200x300/800080/FFFFFF?text=${encodeURIComponent(book.title)}`
              }}
            />
            <div className="modal-book-info">
              <h2>{book.title}</h2>
              <p><strong>Автор:</strong> {book.author}</p>
              <p><strong>Жанр:</strong> {book.genre}</p>
              <p><strong>Год издания:</strong> {book.year}</p>
              <p><strong>Страниц:</strong> {book.pages}</p>
              <p><strong>ISBN:</strong> {book.isbn}</p>
              <p className="modal-price">{book.price} руб.</p>
            </div>
          </div>
          
          <div className="modal-book-description">
            <h3>Описание</h3>
            <p>{book.fullDescription}</p>
          </div>
          
          <div className="modal-buttons">
            <button 
              className="add-to-cart-btn-modal"
              onClick={handleAddToCart}
            >
              Добавить в корзину
            </button>
            <button 
              className="close-modal-btn"
              onClick={onClose}
            >
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookModal