import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Login from './components/Login';
import Register from './components/Register';
import BookList from './components/BookList';
import Cart from './components/Cart';
import Orders from './components/Orders';
import AdminDashboard from './components/AdminDashboard';
import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:8080';

// Add token to all axios requests
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

function App() {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      updateCartCount(JSON.parse(storedUser).id);
    }
  }, []);

  const updateCartCount = async (userId) => {
    try {
      const response = await axios.get(`/api/cart/${userId}`);
      setCartCount(response.data.cartItems.length);
    } catch (error) {
      console.error('Error fetching cart count:', error);
    }
  };

  const handleLogin = (userData, token) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    if (token) {
      localStorage.setItem('token', token);
    }
    updateCartCount(userData.id);
  };

  const handleLogout = () => {
    setUser(null);
    setCartCount(0);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const handleCartUpdate = () => {
    if (user) {
      updateCartCount(user.id);
    }
  };

  return (
    <Router>
      <div className="App">
        <Header user={user} cartCount={cartCount} onLogout={handleLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<BookList user={user} onCartUpdate={handleCartUpdate} />} />
            <Route path="/login" element={user ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} />
            <Route path="/register" element={user ? <Navigate to="/" /> : <Register onLogin={handleLogin} />} />
            <Route path="/cart" element={user ? <Cart user={user} onCartUpdate={handleCartUpdate} /> : <Navigate to="/login" />} />
            <Route path="/orders" element={user ? <Orders user={user} /> : <Navigate to="/login" />} />
            <Route path="/admin" element={user && user.role === 'ADMIN' ? <AdminDashboard user={user} /> : <Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
