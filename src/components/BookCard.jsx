import React from 'react'
import './BookCard.css'

const BookCard = ({ book, onDetailsClick }) => {
  return (
    <div className="book-card fade-in-up">
      <h3 className="book-title">{book.title}</h3>
      
      <div className="book-main">
        <img 
          src={book.cover} 
          alt={book.title}
          className="book-cover"
        />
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
      
      <button 
        className="book-btn"
        onClick={() => onDetailsClick(book)}
      >
        Подробнее
      </button>
    </div>
  )
}

export default BookCard