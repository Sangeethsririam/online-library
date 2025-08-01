
import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => (
  <nav>
    <Link to="/">Home</Link> | <Link to="/books/Fiction">Browse Books</Link> | <Link to="/add">Add Book</Link>
  </nav>
);

export default NavBar;
