import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="contact-info">
        <h3>Свяжитесь с нами</h3>
        <p>Телефон: +7 (951) 311-40-91</p>
        <p>Адрес: 1-я Красноармейская ул., 3, Санкт-Петербург, 190005</p>
        <p>Email: o743b15@voenmeh.ru</p>
        <div className="social-links">
          <a href="#" className="social-link telegram">Telegram</a>
          <a href="#" className="social-link vk">ВКонтакте</a>
          <a href="#" className="social-link whatsapp">WhatsApp</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer