import React, { useState, useEffect } from 'react'
import BookCard from '../components/BookCard'
import BookModal from '../components/BookModal'
import './Catalog.css'

const Catalog = () => {
  const [books, setBooks] = useState([])
  const [selectedBook, setSelectedBook] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  // Mock данные книг (временные данные) - больше книг для демонстрации сетки
  const mockBooks = [
    {
      id: 1,
      title: "Мастер и Маргарита",
      author: "Михаил Булгаков",
      genre: "Роман",
      year: 1967,
      price: 450,
      cover: "/book-covers/master.jpg",
      description: "Великий роман о добре и зле, любви и творчестве.",
      fullDescription: "«Мастер и Маргарита» — самый известный роман Михаила Булгакова. Это произведение, сочетающее в себе элементы сатиры, фантастики и философской притчи. В романе переплетаются две сюжетные линии: история визита дьявола в Москву 1930-х годов и роман о Понтии Пилате, написанный главным героем.",
      pages: 480,
      isbn: "978-5-699-12345-6"
    },
    {
      id: 2,
      title: "Преступление и наказание",
      author: "Фёдор Достоевский",
      genre: "Психологический роман",
      year: 1866,
      price: 380,
      cover: "/book-covers/crime.jpg",
      description: "Глубокое исследование человеческой психологии и морали.",
      fullDescription: "Роман Фёдора Достоевского, одно из самых известных произведений мировой литературы. История бывшего студента Родиона Раскольникова, совершившего убийство и пытающегося оправдать свой поступок созданной им теорией.",
      pages: 592,
      isbn: "978-5-699-12346-3"
    },
    {
      id: 3,
      title: "Война и мир",
      author: "Лев Толстой",
      genre: "Эпопея",
      year: 1869,
      price: 620,
      cover: "/book-covers/war.jpg",
      description: "Монументальная эпопея о судьбах людей в эпоху Наполеоновских войн.",
      fullDescription: "Величайший роман Льва Толстого, охватывающий период с 1805 по 1820 год. В произведении показана жизнь русского общества в эпоху Наполеоновских войн, судьбы нескольких аристократических семей и философские размышления о истории и человеческой природе.",
      pages: 1225,
      isbn: "978-5-699-12347-0"
    },
    {
      id: 4,
      title: "Анна Каренина",
      author: "Лев Толстой",
      genre: "Роман",
      year: 1877,
      price: 520,
      cover: "/book-covers/anna.jpg",
      description: "Трагическая история любви и страсти в высшем обществе.",
      fullDescription: "Один из самых знаменитых романов Льва Толстого. История замужней аристократки Анны Карениной и её романа с блестящим офицером Вронским. Роман затрагивает темы любви, семьи, верности и общественных норм.",
      pages: 864,
      isbn: "978-5-699-12348-7"
    },
    {
      id: 5,
      title: "Евгений Онегин",
      author: "Александр Пушкин",
      genre: "Роман в стихах",
      year: 1833,
      price: 320,
      cover: "/book-covers/onegin.jpg",
      description: "Энциклопедия русской жизни в стихотворной форме.",
      fullDescription: "Роман в стихах Александра Пушкина, одно из самых значительных произведений русской литературы. История молодого аристократа Евгения Онегина, его дружбы с Владимиром Ленским и отношений с Татьяной Лариной.",
      pages: 288,
      isbn: "978-5-699-12349-4"
    },
    {
      id: 6,
      title: "Отцы и дети",
      author: "Иван Тургенев",
      genre: "Роман",
      year: 1862,
      price: 350,
      cover: "/book-covers/fathers.jpg",
      description: "Конфликт поколений в русской литературе XIX века.",
      fullDescription: "Роман Ивана Тургенева, в котором отражён идейный конфликт между либералами-аристократами и революционерами-демократами. Главный герой - Евгений Базаров, нигилист, отрицающий общепринятые ценности.",
      pages: 336,
      isbn: "978-5-699-12350-0"
    },
    {
      id: 7,
      title: "Герой нашего времени",
      author: "Михаил Лермонтов",
      genre: "Психологический роман",
      year: 1840,
      price: 290,
      cover: "/book-covers/hero.jpg",
      description: "Первый психологический роман в русской литературе.",
      fullDescription: "Роман Михаила Лермонтова, состоящий из нескольких повестей, объединённых главным героем - Григорием Печориным. Произведение исследует психологию «лишнего человека» в русском обществе.",
      pages: 224,
      isbn: "978-5-699-12351-7"
    },
    {
      id: 8,
      title: "Мёртвые души",
      author: "Николай Гоголь",
      genre: "Поэма",
      year: 1842,
      price: 410,
      cover: "/book-covers/souls.jpg",
      description: "Сатирическое изображение русской провинциальной жизни.",
      fullDescription: "Поэма Николая Гоголя, в которой представлена галерея сатирических образов помещиков и чиновников. Главный герой - Павел Чичиков, скупающий «мёртвые души» умерших крестьян.",
      pages: 352,
      isbn: "978-5-699-12352-4"
    },
    {
      id: 9,
      title: "Идиот",
      author: "Фёдор Достоевский",
      genre: "Роман",
      year: 1869,
      price: 480,
      cover: "/book-covers/idiot.jpg",
      description: "История о прекрасном человеке в жестоком мире.",
      fullDescription: "Роман Фёдора Достоевского о князе Льве Мышкине, «положительно прекрасном человеке», который пытается жить по христианским заповедям в петербургском обществе, полном страстей, интриг и пороков.",
      pages: 640,
      isbn: "978-5-699-12353-1"
    }
  ]

  useEffect(() => {
    // Имитация загрузки данных
    setTimeout(() => {
      setBooks(mockBooks)
      setLoading(false)
    }, 500) // Уменьшаем время загрузки для теста
  }, [])

  const handleBookDetails = (book) => {
    setSelectedBook(book)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedBook(null)
  }

  if (loading) {
    return (
      <div className="catalog">
        <div className="loading">Загрузка книг...</div>
      </div>
    )
  }

  return (
    <div className="catalog">
      <h1>Каталог книг</h1>
      
      <section className="books-section">
        {books.map(book => (
          <BookCard 
            key={book.id}
            book={book}
            onDetailsClick={handleBookDetails}
          />
        ))}
      </section>

      <BookModal 
        book={selectedBook}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  )
}

export default Catalog