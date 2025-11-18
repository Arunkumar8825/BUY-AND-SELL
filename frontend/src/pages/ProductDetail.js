import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsAPI } from '../utils/api';
import { formatPrice, formatDate } from '../utils/helpers';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await productsAPI.getById(id);
      setProduct(res.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={loadingStyle}>Loading product...</div>;
  }

  if (!product) {
    return <div style={notFoundStyle}>Product not found</div>;
  }

  const isOwner = user && product.seller._id === user._id;

  return (
    <div style={containerStyle}>
      <div style={productDetailStyle}>
        <div style={imageSectionStyle}>
          {product.images && product.images.length > 0 ? (
            <img 
              src={product.images[0]} 
              alt={product.title}
              style={mainImageStyle}
            />
          ) : (
            <div style={noImageLargeStyle}>
              <div>📷</div>
              <p>No Image Available</p>
            </div>
          )}
        </div>

        <div style={infoSectionStyle}>
          <h1 style={productTitleStyle}>{product.title}</h1>
          <p style={productPriceStyle}>{formatPrice(product.price)}</p>
          
          <div style={detailsGridStyle}>
            <div style={detailItemStyle}>
              <strong>Category:</strong> 
              <span style={detailValueStyle}>
                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
              </span>
            </div>
            <div style={detailItemStyle}>
              <strong>Condition:</strong> 
              <span style={detailValueStyle}>
                {product.condition === 'like new' ? 'Like New' : 
                 product.condition.charAt(0).toUpperCase() + product.condition.slice(1)}
              </span>
            </div>
            <div style={detailItemStyle}>
              <strong>Location:</strong> 
              <span style={detailValueStyle}>📍 {product.location}</span>
            </div>
            <div style={detailItemStyle}>
              <strong>Listed:</strong> 
              <span style={detailValueStyle}>{formatDate(product.createdAt)}</span>
            </div>
          </div>

          <div style={descriptionSectionStyle}>
            <h3>Description</h3>
            <p style={descriptionTextStyle}>{product.description}</p>
          </div>

          <div style={sellerSectionStyle}>
            <h3>Seller Information</h3>
            <div style={sellerInfoStyle}>
              <p><strong>Name:</strong> {product.seller.name}</p>
              <p><strong>Email:</strong> {product.seller.email}</p>
              <p><strong>Phone:</strong> {product.seller.phone}</p>
              <p><strong>Location:</strong> {product.seller.location}</p>
            </div>
          </div>

          {isOwner ? (
            <div style={ownerActionsStyle}>
              <p style={ownerNoteStyle}>This is your product</p>
              <Link to="/my-products" style={manageButtonStyle}>
                Manage My Products
              </Link>
            </div>
          ) : (
            <div style={contactSectionStyle}>
              <h3>Interested in this item?</h3>
              <p>Contact the seller directly using the information above.</p>
              <div style={contactInfoStyle}>
                <p>📧 Email: {product.seller.email}</p>
                <p>📞 Phone: {product.seller.phone}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const containerStyle = {
  minHeight: '100vh',
  padding: '2rem 1rem',
  backgroundColor: '#f8f9fa'
};

const productDetailStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '3rem',
  maxWidth: '1200px',
  margin: '0 auto',
  backgroundColor: 'white',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  padding: '2rem'
};

const imageSectionStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem'
};

const mainImageStyle = {
  width: '100%',
  height: '400px',
  objectFit: 'cover',
  borderRadius: '8px'
};

const noImageLargeStyle = {
  width: '100%',
  height: '400px',
  backgroundColor: '#ecf0f1',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '8px',
  color: '#7f8c8d',
  fontSize: '1.5rem'
};

const infoSectionStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem'
};

const productTitleStyle = {
  fontSize: '2rem',
  color: '#2c3e50',
  marginBottom: '0.5rem'
};

const productPriceStyle = {
  fontSize: '2.5rem',
  fontWeight: 'bold',
  color: '#27ae60',
  marginBottom: '1rem'
};

const detailsGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '1rem',
  padding: '1.5rem',
  backgroundColor: '#f8f9fa',
  borderRadius: '8px'
};

const detailItemStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem'
};

const detailValueStyle = {
  color: '#2c3e50',
  fontWeight: '500'
};

const descriptionSectionStyle = {
  padding: '1.5rem',
  backgroundColor: '#f8f9fa',
  borderRadius: '8px'
};

const descriptionTextStyle = {
  lineHeight: '1.6',
  color: '#2c3e50',
  whiteSpace: 'pre-wrap'
};

const sellerSectionStyle = {
  padding: '1.5rem',
  backgroundColor: '#f8f9fa',
  borderRadius: '8px'
};

const sellerInfoStyle = {
  marginTop: '1rem'
};

const ownerActionsStyle = {
  padding: '1.5rem',
  backgroundColor: '#e8f5e8',
  borderRadius: '8px',
  textAlign: 'center'
};

const ownerNoteStyle = {
  color: '#27ae60',
  fontWeight: 'bold',
  marginBottom: '1rem'
};

const manageButtonStyle = {
  display: 'inline-block',
  backgroundColor: '#3498db',
  color: 'white',
  padding: '0.75rem 1.5rem',
  textDecoration: 'none',
  borderRadius: '4px',
  fontWeight: 'bold'
};

const contactSectionStyle = {
  padding: '1.5rem',
  backgroundColor: '#e3f2fd',
  borderRadius: '8px'
};

const contactInfoStyle = {
  marginTop: '1rem',
  padding: '1rem',
  backgroundColor: 'white',
  borderRadius: '4px'
};

const loadingStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '50vh',
  fontSize: '1.2rem'
};

const notFoundStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '50vh',
  fontSize: '1.5rem',
  color: '#e74c3c'
};

export default ProductDetail;