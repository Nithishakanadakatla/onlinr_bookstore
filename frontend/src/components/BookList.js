import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './BookList.css';

const BookList = ({ user, onCartUpdate }) => {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addingToCart, setAddingToCart] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [booksByCategory, setBooksByCategory] = useState({});

  useEffect(() => {
    fetchBooks();
    fetchCategories();
  }, []);

  useEffect(() => {
    filterBooks();
    groupBooksByCategory();
  }, [books, searchTerm, selectedCategory]);

  const groupBooksByCategory = () => {
    const grouped = {};
    books.forEach(book => {
      if (!grouped[book.category]) {
        grouped[book.category] = [];
      }
      grouped[book.category].push(book);
    });
    setBooksByCategory(grouped);
  };

  const fetchBooks = async () => {
    try {
      const response = await axios.get('/api/books/available');
      setBooks(response.data);
    } catch (error) {
      setError('Failed to fetch books');
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/books/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const filterBooks = () => {
    let filtered = books;

    if (searchTerm) {
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(book => book.category === selectedCategory);
    }

    setFilteredBooks(filtered);
  };

  const addToCart = async (book) => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }

    if (book.stockQuantity <= 0) {
      alert('Book is out of stock');
      return;
    }

    setAddingToCart(book.id);
    try {
      await axios.post('/api/cart/add', {
        userId: user.id,
        bookId: book.id,
        quantity: 1
      });
      onCartUpdate();
      alert('Book added to cart!');
    } catch (error) {
      alert('Failed to add book to cart');
      console.error('Error adding to cart:', error);
    } finally {
      setAddingToCart(null);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
  };

  if (loading) {
    return <div className="loading">Loading books...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="book-list-container">
      <h1>Online Bookstore</h1>

      <div className="filters-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search books by title, author, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="category-filter">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {(searchTerm || selectedCategory) && (
          <button onClick={clearFilters} className="clear-filters-btn">
            Clear Filters
          </button>
        )}
      </div>

      {(searchTerm || selectedCategory) ? (
        <>
          <div className="results-info">
            <p>Showing {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''}</p>
          </div>

          <div className="books-grid">
            {filteredBooks.map(book => (
              <div key={book.id} className="book-card">
                <div className="book-image">
                  {book.imageUrl ? (
                    <img src={book.imageUrl} alt={book.title} />
                  ) : (
                    <div className="no-image">📚</div>
                  )}
                </div>

                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p className="author">by {book.author}</p>
                  <p className="category">{book.category}</p>
                  <p className="description">{book.description.substring(0, 100)}...</p>
                  <p className="price">₹{book.price.toFixed(2)}</p>
                  <p className={`stock ${book.stockQuantity > 0 ? 'in-stock' : 'out-of-stock'}`}>
                    {book.stockQuantity > 0 ? `In Stock (${book.stockQuantity})` : 'Out of Stock'}
                  </p>
                </div>

                <button
                  onClick={() => addToCart(book)}
                  disabled={addingToCart === book.id || book.stockQuantity <= 0}
                  className="add-to-cart-btn"
                >
                  {addingToCart === book.id ? 'Adding...' : book.stockQuantity > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <div className="no-results">
              <p>No books found matching your criteria.</p>
              <button onClick={clearFilters} className="clear-filters-btn">
                Clear Filters
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="categorized-books">
          {Object.keys(booksByCategory).map(category => (
            <div key={category} className="category-section">
              <h2 className="category-title">{category}</h2>
              <div className="books-grid">
                {booksByCategory[category].slice(0, 4).map(book => (
                  <div key={book.id} className="book-card">
                    <div className="book-image">
                      {book.imageUrl ? (
                        <img src={book.imageUrl} alt={book.title} />
                      ) : (
                        <div className="no-image">📚</div>
                      )}
                    </div>

                    <div className="book-info">
                      <h3>{book.title}</h3>
                      <p className="author">by {book.author}</p>
                      <p className="description">{book.description.substring(0, 100)}...</p>
                      <p className="price">₹{book.price.toFixed(2)}</p>
                      <p className={`stock ${book.stockQuantity > 0 ? 'in-stock' : 'out-of-stock'}`}>
                        {book.stockQuantity > 0 ? `In Stock (${book.stockQuantity})` : 'Out of Stock'}
                      </p>
                    </div>

                    <button
                      onClick={() => addToCart(book)}
                      disabled={addingToCart === book.id || book.stockQuantity <= 0}
                      className="add-to-cart-btn"
                    >
                      {addingToCart === book.id ? 'Adding...' : book.stockQuantity > 0 ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                  </div>
                ))}
              </div>
              {booksByCategory[category].length > 4 && (
                <button
                  className="view-more-btn"
                  onClick={() => setSelectedCategory(category)}
                >
                  View More {category} Books
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookList;
