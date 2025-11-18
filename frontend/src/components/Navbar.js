import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={navbarStyle}>
      <div style={containerStyle}>
        <Link to="/" style={brandStyle}>
          Buy&Sell
        </Link>
        
        <div style={navLinksStyle}>
          <Link to="/products" style={linkStyle}>Browse Products</Link>
          
          {user ? (
            <>
              <Link to="/add-product" style={linkStyle}>Sell Item</Link>
              <Link to="/my-products" style={linkStyle}>My Products</Link>
              <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
              <span style={userStyle}>Hello, {user.name}</span>
              <button onClick={handleLogout} style={logoutButtonStyle}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={linkStyle}>Login</Link>
              <Link to="/register" style={linkStyle}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const navbarStyle = {
  backgroundColor: '#2c3e50',
  padding: '1rem 0',
  color: 'white',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const brandStyle = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: 'white',
  textDecoration: 'none'
};

const navLinksStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem'
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '4px',
  transition: 'background-color 0.3s'
};

const userStyle = {
  margin: '0 1rem',
  color: '#ecf0f1'
};

const logoutButtonStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  border: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: 'bold'
};

export default Navbar;