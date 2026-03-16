import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = ({ user }) => {
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ totalBooks: 0, totalOrders: 0, totalRevenue: 0 });
  const [loading, setLoading] = useState(true);
  const [showAddBook, setShowAddBook] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    description: '',
    price: 0,
    stockQuantity: 0,
    publisher: '',
    publicationYear: 2024,
    imageUrl: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [booksRes, ordersRes, statsRes] = await Promise.all([
        axios.get('/api/books'),
        axios.get('/api/admin/orders'),
        axios.get('/api/admin/stats')
      ]);
      setBooks(booksRes.data);
      setOrders(ordersRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookForm({ ...bookForm, [name]: name === 'price' || name === 'stockQuantity' || name === 'publicationYear' ? parseFloat(value) : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBook) {
        await axios.put(`/api/admin/book/${editingBook.id}`, bookForm);
      } else {
        await axios.post('/api/admin/book', bookForm);
      }
      setShowAddBook(false);
      setEditingBook(null);
      setBookForm({
        title: '',
        author: '',
        isbn: '',
        category: '',
        description: '',
        price: 0,
        stockQuantity: 0,
        publisher: '',
        publicationYear: 2024,
        imageUrl: ''
      });
      fetchData();
    } catch (error) {
      console.error('Error saving book:', error);
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setBookForm({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      description: book.description,
      price: book.price,
      stockQuantity: book.stockQuantity,
      publisher: book.publisher || '',
      publicationYear: book.publicationYear || 2024,
      imageUrl: book.imageUrl || ''
    });
    setShowAddBook(true);
  };

  const handleDelete = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`/api/admin/book/${bookId}`);
        fetchData();
      } catch (error) {
        console.error('Error deleting book:', error);
      }
    }
  };

  const handleOrderStatus = async (orderId, status) => {
    try {
      await axios.put(`/api/admin/order/${orderId}/status`, status);
      fetchData();
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading admin dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      
      <div className="stats-cards">
        <div className="stat-card">
          <h3>Total Books</h3>
          <p className="stat-value">{stats.totalBooks}</p>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-value">{stats.totalOrders}</p>
        </div>
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p className="stat-value">₹{stats.totalRevenue.toFixed(2)}</p>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="section-header">
          <h2>Book Management</h2>
          <button 
            className="add-book-btn"
            onClick={() => { setShowAddBook(true); setEditingBook(null); setBookForm({
              title: '',
              author: '',
              isbn: '',
              category: '',
              description: '',
              price: 0,
              stockQuantity: 0,
              publisher: '',
              publicationYear: 2024,
              imageUrl: ''
            });}}
          >
            + Add New Book
          </button>
        </div>

        {showAddBook && (
          <div className="book-form-container">
            <h3>{editingBook ? 'Edit Book' : 'Add New Book'}</h3>
            <form onSubmit={handleSubmit} className="book-form">
              <div className="form-row">
                <input type="text" name="title" placeholder="Title" value={bookForm.title} onChange={handleInputChange} required />
                <input type="text" name="author" placeholder="Author" value={bookForm.author} onChange={handleInputChange} required />
              </div>
              <div className="form-row">
                <input type="text" name="isbn" placeholder="ISBN" value={bookForm.isbn} onChange={handleInputChange} required />
                <input type="text" name="category" placeholder="Category" value={bookForm.category} onChange={handleInputChange} required />
              </div>
              <div className="form-row">
                <input type="number" name="price" placeholder="Price" value={bookForm.price} onChange={handleInputChange} required />
                <input type="number" name="stockQuantity" placeholder="Stock Quantity" value={bookForm.stockQuantity} onChange={handleInputChange} required />
              </div>
              <textarea name="description" placeholder="Description" value={bookForm.description} onChange={handleInputChange} required />
              <div className="form-row">
                <input type="text" name="publisher" placeholder="Publisher" value={bookForm.publisher} onChange={handleInputChange} />
                <input type="number" name="publicationYear" placeholder="Publication Year" value={bookForm.publicationYear} onChange={handleInputChange} />
              </div>
              <input type="text" name="imageUrl" placeholder="Image URL" value={bookForm.imageUrl} onChange={handleInputChange} />
              <div className="form-buttons">
                <button type="submit" className="save-btn">{editingBook ? 'Update Book' : 'Add Book'}</button>
                <button type="button" className="cancel-btn" onClick={() => { setShowAddBook(false); setEditingBook(null); }}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="books-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map(book => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>₹{book.price.toFixed(2)}</td>
                  <td>{book.stockQuantity}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(book)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(book.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Order Management</h2>
        <div className="orders-table">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>User</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th>Order Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.user?.username}</td>
                  <td>₹{order.totalAmount.toFixed(2)}</td>
                  <td>
                    <span className={`status-badge ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                  <td>
                    <select 
                      value={order.status} 
                      onChange={(e) => handleOrderStatus(order.id, e.target.value)}
                      className="status-select"
                    >
                      <option value="PENDING">Pending</option>
                      <option value="CONFIRMED">Confirmed</option>
                      <option value="SHIPPED">Shipped</option>
                      <option value="DELIVERED">Delivered</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

