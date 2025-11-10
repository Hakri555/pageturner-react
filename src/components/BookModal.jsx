import React from 'react'
import './BookModal.css'

const BookModal = ({ book, isOpen, onClose }) => {
  if (!isOpen || !book) return null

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
          
          <button className="add-to-cart-btn">
            Добавить в корзину
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookModal