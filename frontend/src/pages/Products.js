import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../utils/api';
import { formatPrice } from '../utils/helpers';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const categories = ['electronics', 'fashion', 'home', 'sports', 'books', 'vehicles', 'other'];

  useEffect(() => {
    fetchProducts();
  }, [search, category, currentPage]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = { 
        search, 
        category, 
        page: currentPage,
        limit: 12 
      };
      
      const res = await productsAPI.getAll(params);
      setProducts(res.data.products);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  if (loading) {
    return <div style={loadingStyle}>Loading products...</div>;
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Browse Products</h1>
        
        <div style={filtersStyle}>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={handleSearch}
            style={searchInputStyle}
          />
          
          <select
            value={category}
            onChange={handleCategoryChange}
            style={selectStyle}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {products.length === 0 ? (
        <div style={emptyStyle}>
          <h3>No products found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      ) : (
        <>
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
                  <p style={productLocationStyle}>📍 {product.location}</p>
                  
                  <Link to={`/product/${product._id}`} style={viewButtonStyle}>
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={paginationStyle}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  style={{
                    ...pageButtonStyle,
                    ...(page === currentPage ? activePageButtonStyle : {})
                  }}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </>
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
  maxWidth: '1200px',
  margin: '0 auto 2rem',
  textAlign: 'center'
};

const titleStyle = {
  fontSize: '2.5rem',
  color: '#2c3e50',
  marginBottom: '1rem'
};

const filtersStyle = {
  display: 'flex',
  gap: '1rem',
  justifyContent: 'center',
  flexWrap: 'wrap',
  marginBottom: '2rem'
};

const searchInputStyle = {
  padding: '0.75rem',
  border: '1px solid #ddd',
  borderRadius: '4px',
  fontSize: '1rem',
  width: '300px',
  maxWidth: '100%'
};

const selectStyle = {
  padding: '0.75rem',
  border: '1px solid #ddd',
  borderRadius: '4px',
  fontSize: '1rem'
};

const productsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
  gap: '2rem',
  maxWidth: '1200px',
  margin: '0 auto'
};

const productCardStyle = {
  backgroundColor: 'white',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  overflow: 'hidden',
  transition: 'transform 0.3s',
  cursor: 'pointer'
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

const productLocationStyle = {
  color: '#3498db',
  marginBottom: '1rem',
  fontSize: '0.9rem'
};

const viewButtonStyle = {
  display: 'block',
  textAlign: 'center',
  backgroundColor: '#3498db',
  color: 'white',
  padding: '0.75rem',
  textDecoration: 'none',
  borderRadius: '4px',
  fontWeight: 'bold'
};

const loadingStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '50vh',
  fontSize: '1.2rem'
};

const emptyStyle = {
  textAlign: 'center',
  padding: '4rem 1rem',
  color: '#7f8c8d'
};

const paginationStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '0.5rem',
  marginTop: '3rem',
  flexWrap: 'wrap'
};

const pageButtonStyle = {
  padding: '0.5rem 1rem',
  border: '1px solid #ddd',
  backgroundColor: 'white',
  borderRadius: '4px',
  cursor: 'pointer'
};

const activePageButtonStyle = {
  backgroundColor: '#3498db',
  color: 'white',
  borderColor: '#3498db'
};

export default Products;