import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showDetails, setShowDetails] = useState({});
  const navigate = useNavigate();

  const categories = ['Fiction', 'Non-Fiction', 'Sci-Fi', 'Romance'];

  const popularBooks = [
    {
      id: '20',
      title: 'Rich Dad Poor Dad',
      author: 'Robert Kiyosaki',
      description: 'A personal finance classic exploring the differences in mindset between the rich and the poor.',
      cover: 'https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg'
    },
    {
      id: '2',
      title: '1984',
      author: 'George Orwell',
      description: 'Dystopian novel on surveillance and control.',
      cover: 'https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg'
    },
    {
      id: '3',
      title: 'Atomic Habits',
      author: 'James Clear',
      description: 'How tiny changes lead to big results.',
      cover: 'https://m.media-amazon.com/images/I/91bYsX41DVL.jpg'
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/browse?search=${encodeURIComponent(searchTerm)}`);
  };

  const toggleDetails = (id) => {
    setShowDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="home-page">
      <h1>Welcome to the Online Library</h1>

      <h2>Categories</h2>
      <ul className="category-list">
        {categories.map((cat) => (
          <li key={cat}>
            <Link to={`/books/${cat}`}>{cat}</Link>
          </li>
        ))}
      </ul>

      <h2>Popular Books</h2>
      <div className="book-grid">
        {popularBooks.map((book) => (
          <div key={book.id} className="book-card">
            <img src={book.cover} alt={book.title} />
            <h3>{book.title}</h3>
            <button onClick={() => toggleDetails(book.id)}>
              {showDetails[book.id] ? 'Hide Details' : 'View More'}
            </button>
            {showDetails[book.id] && (
              <div className="book-details">
                <p><strong>Author:</strong> {book.author}</p>
                <p>{book.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSearch} className="home-search-form">
        <input
          type="text"
          placeholder="Search books..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </div>
  );
};

export default Home;
