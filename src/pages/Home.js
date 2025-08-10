import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlist(saved);
  }, []);

  const toggleWishlist = (product) => {
    let updated = [...wishlist];
    const index = updated.findIndex(item => item._id === product._id);

    if (index !== -1) {
      updated.splice(index, 1); // remove
    } else {
      updated.push(product); // add
    }

    setWishlist(updated);
    localStorage.setItem('wishlist', JSON.stringify(updated));
  };

  const isWishlisted = (id) => wishlist.some(item => item._id === id);

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const randomProducts = [...products]
    .sort(() => 0.5 - Math.random())
    .slice(0, 50);

  return (
    <div>
      <div>
        <h3>🛍️ Product Listing</h3>

        {/* 🔍 Search */}
        <input
          type="text"
          placeholder="Search products..."
          className="form-control mb-4"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        
        {randomProducts.length > 0 && (
          <div
            id="productCarousel"
            className="carousel slide mb-4"
            data-bs-ride="carousel"
            data-bs-interval="2500"
          >
            <div className="carousel-inner">
              {randomProducts.map((product, index) => (
                <div
                  key={product._id}
                  className={`carousel-item ${index === 0 ? 'active' : ''}`}
                  onClick={() => navigate(`/product/${product._id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <img
                    src={product.image || 'https://via.placeholder.com/900x300'}
                    className="d-block w-100 mx-auto"
                    alt={product.name}
                    style={{
                      height: '300px',
                      objectFit: 'contain',
                      objectPosition: 'center',
                      backgroundColor: '#f8f9fa'
                    }}
                  />
                  <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                    <h5>{product.name}</h5>
                  </div>
                </div>
              ))}
            </div>

            
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#productCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true" />
              <span className="visually-hidden">Previous</span>
            </button>

            
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#productCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true" />
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        )}

        {/*  Product Grid */}
        <div className="row">
          {filtered.length > 0 ? (
            filtered.map(product => (
              <div key={product._id} className="col-md-4 mb-4 d-flex">
  <div className="w-100 position-relative">
    <ProductCard product={product} />
                  <button
                    className="btn btn-sm position-absolute top-0 end-0 m-2"
                    onClick={() => toggleWishlist(product)}
                    title="Toggle Wishlist"
                    style={{ background: 'transparent', border: 'none' }}
                  >
                    <span style={{ fontSize: '22px', color: isWishlisted(product._id) ? 'red' : 'gray' }}>
                      {isWishlisted(product._id) ? '❤️' : '🤍'}
                    </span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>No matching products found.</p>
          )}
        </div>
      </div>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default Home;
