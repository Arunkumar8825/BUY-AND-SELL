import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../utils/api';
import { formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';

const MyProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyProducts();
  }, []);

  const fetchMyProducts = async () => {
    try {
      const res = await productsAPI.getUserProducts();
      setProducts(res.data);
    } catch (error) {
      toast.error('Failed to fetch your products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productsAPI.delete(productId);
        toast.success('Product deleted successfully');
        fetchMyProducts(); // Refresh the list
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  if (loading) {
    return <div style={loadingStyle}>Loading your products...</div>;
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>My Products</h1>
        <Link to="/add-product" style={addButtonStyle}>
          + Add New Product
        </Link>
      </div>

      {products.length === 0 ? (
        <div style={emptyStateStyle}>
          <h3>You haven't listed any products yet</h3>
          <p>Start selling by listing your first item!</p>
          <Link to="/add-product" style={primaryButtonStyle}>
            List Your First Item
          </Link>
        </div>
      ) : (
        <div style={productsGridStyle}>
          {products.map(product => (
            <div key={product._id} style={productCardStyle}>
              <div style={imagePlaceholderStyle}>
                {product.images && product.images.length > 0 ? (
                  <img 
                    src={product.images[0]} 
                    alt={product.title}
                    style={imageStyle}
                  />
                ) : (
                  <div style={noImageStyle}>📷 No Image</div>
                )}
              </div>
              
              <div style={productInfoStyle}>
                <h3 style={productTitleStyle}>{product.title}</h3>
                <p style={productPriceStyle}>{formatPrice(product.price)}</p>
                <p style={productCategoryStyle}>
                  {product.category} • {product.condition}
                </p>
                <p style={productStatusStyle}>
                  Status: <span style={{
                    color: product.status === 'available' ? '#27ae60' : '#e74c3c',
                    fontWeight: 'bold'
                  }}>
                    {product.status === 'available' ? 'Available' : 'Sold'}
                  </span>
                </p>
                
                <div style={actionsStyle}>
                  <Link 
                    to={`/product/${product._id}`} 
                    style={viewButtonStyle}
                  >
                    View
                  </Link>
                  <Link 
                    to={`/edit-product/${product._id}`} 
                    style={editButtonStyle}
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(product._id)}
                    style={deleteButtonStyle}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const containerStyle = {
  minHeight: '100vh',
  padding: '2rem 1rem',
  backgroundColor: '#f8f9fa'
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  maxWidth: '1200px',
  margin: '0 auto 2rem',
  flexWrap: 'wrap',
  gap: '1rem'
};

const titleStyle = {
  fontSize: '2.5rem',
  color: '#2c3e50'
};

const addButtonStyle = {
  backgroundColor: '#27ae60',
  color: 'white',
  padding: '0.75rem 1.5rem',
  textDecoration: 'none',
  borderRadius: '4px',
  fontWeight: 'bold'
};

const productsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
  gap: '2rem',
  maxWidth: '1200px',
  margin: '0 auto'
};

const productCardStyle = {
  backgroundColor: 'white',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  overflow: 'hidden',
  transition: 'transform 0.3s'
};

const imagePlaceholderStyle = {
  height: '200px',
  backgroundColor: '#ecf0f1',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const imageStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover'
};

const noImageStyle = {
  color: '#7f8c8d',
  fontSize: '1.2rem'
};

const productInfoStyle = {
  padding: '1.5rem'
};

const productTitleStyle = {
  fontSize: '1.2rem',
  fontWeight: 'bold',
  marginBottom: '0.5rem',
  color: '#2c3e50'
};

const productPriceStyle = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: '#27ae60',
  marginBottom: '0.5rem'
};

const productCategoryStyle = {
  color: '#7f8c8d',
  marginBottom: '0.5rem',
  fontSize: '0.9rem'
};

const productStatusStyle = {
  marginBottom: '1rem',
  fontSize: '0.9rem'
};

const actionsStyle = {
  display: 'flex',
  gap: '0.5rem',
  flexWrap: 'wrap'
};

const viewButtonStyle = {
  flex: 1,
  textAlign: 'center',
  backgroundColor: '#3498db',
  color: 'white',
  padding: '0.5rem',
  textDecoration: 'none',
  borderRadius: '4px',
  fontSize: '0.9rem'
};

const editButtonStyle = {
  flex: 1,
  textAlign: 'center',
  backgroundColor: '#f39c12',
  color: 'white',
  padding: '0.5rem',
  textDecoration: 'none',
  borderRadius: '4px',
  fontSize: '0.9rem'
};

const deleteButtonStyle = {
  flex: 1,
  backgroundColor: '#e74c3c',
  color: 'white',
  padding: '0.5rem',
  border: 'none',
  borderRadius: '4px',
  fontSize: '0.9rem',
  cursor: 'pointer'
};

const loadingStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '50vh',
  fontSize: '1.2rem'
};

const emptyStateStyle = {
  textAlign: 'center',
  padding: '4rem 1rem',
  color: '#7f8c8d'
};

const primaryButtonStyle = {
  display: 'inline-block',
  backgroundColor: '#3498db',
  color: 'white',
  padding: '0.75rem 1.5rem',
  textDecoration: 'none',
  borderRadius: '4px',
  fontWeight: 'bold',
  marginTop: '1rem'
};

export default MyProducts;