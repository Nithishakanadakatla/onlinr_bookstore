import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ user, cartCount, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>Online Bookstore</h1>
        </Link>

        <nav className="nav">
          <Link to="/" className="nav-link">Books</Link>

          {user ? (
            <>
              <Link to="/cart" className="nav-link cart-link">
                Cart ({cartCount})
              </Link>
              <Link to="/orders" className="nav-link">Orders</Link>
              {user.role === 'ADMIN' && (
                <Link to="/admin" className="nav-link admin-link">Admin</Link>
              )}
              <span className="user-info">Welcome, {user.username}</span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
