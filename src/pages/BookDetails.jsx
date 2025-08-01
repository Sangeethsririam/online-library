import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = useSelector((state) => state.books.find((b) => b.id === id));

  if (!book) return <p>Book not found</p>;

  return (
    <div>
      <img src={book.cover} alt={book.title} width="200" />
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>{book.description}</p>
      <p>Rating: {book.rating}</p>
      <button onClick={() => navigate(`/books/${book.category}`)}>Back to Browse</button>
    </div>
  );
};

export default BookDetails;