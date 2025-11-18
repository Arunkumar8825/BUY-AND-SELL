import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <h1 style={titleStyle}>Welcome to Buy&Sell</h1>
        <p style={subtitleStyle}>Your trusted marketplace for buying and selling items</p>
        
        {!user ? (
          <div style={buttonGroupStyle}>
            <Link to="/register" style={primaryButtonStyle}>
              Get Started
            </Link>
            <Link to="/products" style={secondaryButtonStyle}>
              Browse Items
            </Link>
          </div>
        ) : (
          <div style={buttonGroupStyle}>
            <Link to="/add-product" style={primaryButtonStyle}>
              Sell Something
            </Link>
            <Link to="/products" style={secondaryButtonStyle}>
              Browse Marketplace
            </Link>
          </div>
        )}
      </header>

      <section style={featuresStyle}>
        <h2 style={sectionTitleStyle}>Why Choose Us?</h2>
        <div style={featuresGridStyle}>
          <div style={featureCardStyle}>
            <h3>🛒 Easy to Use</h3>
            <p>Simple and intuitive interface for buying and selling</p>
          </div>
          <div style={featureCardStyle}>
            <h3>🔒 Secure</h3>
            <p>Safe and secure transactions with verified users</p>
          </div>
          <div style={featureCardStyle}>
            <h3>📍 Local</h3>
            <p>Connect with buyers and sellers in your area</p>
          </div>
        </div>
      </section>
    </div>
  );
};

const containerStyle = {
  minHeight: '100vh'
};

const headerStyle = {
  textAlign: 'center',
  padding: '4rem 1rem',
  backgroundColor: '#f8f9fa',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white'
};

const titleStyle = {
  fontSize: '3rem',
  marginBottom: '1rem',
  color: 'white'
};

const subtitleStyle = {
  fontSize: '1.2rem',
  marginBottom: '2rem',
  opacity: 0.9
};

const buttonGroupStyle = {
  display: 'flex',
  gap: '1rem',
  justifyContent: 'center',
  flexWrap: 'wrap'
};

const primaryButtonStyle = {
  backgroundColor: '#27ae60',
  color: 'white',
  padding: '0.75rem 2rem',
  textDecoration: 'none',
  borderRadius: '4px',
  fontWeight: 'bold',
  fontSize: '1.1rem'
};

const secondaryButtonStyle = {
  backgroundColor: 'transparent',
  color: 'white',
  padding: '0.75rem 2rem',
  textDecoration: 'none',
  border: '2px solid white',
  borderRadius: '4px',
  fontWeight: 'bold',
  fontSize: '1.1rem'
};

const featuresStyle = {
  padding: '4rem 1rem',
  maxWidth: '1200px',
  margin: '0 auto'
};

const sectionTitleStyle = {
  textAlign: 'center',
  marginBottom: '3rem',
  color: '#2c3e50',
  fontSize: '2.5rem'
};

const featuresGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '2rem'
};

const featureCardStyle = {
  padding: '2rem',
  backgroundColor: 'white',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  textAlign: 'center',
  transition: 'transform 0.3s',
  cursor: 'pointer'
};

export default Home;