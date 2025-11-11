import React from 'react'
import './BookCard.css'

const BookCard = ({ book, onDetailsClick, onAddToCart }) => {
  const handleAddToCart = (e) => {
    e.stopPropagation() // Предотвращаем всплытие события
    onAddToCart(book)
  }

  return (
    <div className="book-card fade-in-up">
      <h3 className="book-title">{book.title}</h3>
      
      <div className="book-main">
        <div className="book-cover-container">
          <img 
            src={book.cover} 
            alt={book.title}
            className="book-cover"
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/140x200/800080/FFFFFF?text=${encodeURIComponent(book.title)}`
            }}
          />
        </div>
        <div className="book-info">
          <p><strong>Автор:</strong> {book.author}</p>
          <p><strong>Жанр:</strong> {book.genre}</p>
          <p><strong>Год:</strong> {book.year}</p>
          <p><strong>Цена:</strong> {book.price} руб.</p>
        </div>
      </div>
      
      <p className="book-desc">
        {book.description}
      </p>
      
      <div className="book-buttons">
        <button 
          className="btn-details"
          onClick={() => onDetailsClick(book)}
        >
          Подробнее
        </button>
        <button 
          className="btn-cart"
          onClick={handleAddToCart}
        >
          В корзину
        </button>
      </div>
    </div>
  )
}

export default BookCard