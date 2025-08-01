import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useParams, useLocation } from 'react-router-dom';
import BookCard from '../components/BookCard';

const BrowseBooks = () => {
  const { category } = useParams();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialSearch = params.get('search') || '';

  const books = useSelector((state) => state.books);
  const [search, setSearch] = useState(initialSearch);
  const [filteredBooks, setFilteredBooks] = useState([]);

  useEffect(() => {
    const filtered = books.filter((book) => {
      const matchesCategory = category ? book.category.toLowerCase() === category.toLowerCase() : true;
      const matchesSearch =
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    setFilteredBooks(filtered);
  }, [books, search, category]);

  return (
    <div>
      <h1>Browse Books</h1>
      <input
        type="text"
        placeholder="Search by title or author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filteredBooks.length === 0 ? (
        <p>No books found.</p>
      ) : (
        filteredBooks.map((book) => <BookCard key={book.id} book={book} />)
      )}
    </div>
  );
};

export default BrowseBooks;