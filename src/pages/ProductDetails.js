import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import BackToTop from '../components/BackToTop';

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [rating, setRating] = useState(0);
  const [stockStatus, setStockStatus] = useState('');
  const [wishlist, setWishlist] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
  axios.get(`http://localhost:5000/api/products/${id}`)
    .then(res => {
      const data = res.data;
      setProduct(data);
      setRating(Math.floor(Math.random() * 5) + 1);
      setStockStatus(Math.floor(Math.random() * 10) === 0 ? 'Out of Stock' : 'In Stock');

      const stored = JSON.parse(localStorage.getItem('wishlist')) || [];
      const isWished = stored.some(p => p._id === data._id);
      setWishlist(isWished);
    })
    .catch(err => console.log(err));
}, [id]);


  const toggleWishlist = () => {
  let stored = JSON.parse(localStorage.getItem('wishlist')) || [];
  const exists = stored.find(item => item._id === product._id);

  if (exists) {
    stored = stored.filter(item => item._id !== product._id);
    setWishlist(false);
  } else {
    stored.push(product);
    setWishlist(true);
  }

  localStorage.setItem('wishlist', JSON.stringify(stored));
};


  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Product added to cart!');
  };

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  };

  return (
    <div className="container mt-4 text-center">
      <div className="card mx-auto shadow m-4" style={{ maxWidth: '650px', padding: '20px' }}>
        <img
          src={product.image || 'https://via.placeholder.com/300'}
          className="card-img-top"
          alt={product.name}
          style={{ height: '250px', objectFit: 'contain' }}
        />

        <div className="card-body">
          <h5 className="card-title d-flex justify-content-between align-items-center">
            {product.name}
            <button
              onClick={toggleWishlist}
              className="btn btn-sm"
              title="Add to Wishlist"
            >
              <span style={{ color: wishlist ? 'red' : 'gray', fontSize: '20px' }}>
                {wishlist ? '❤️' : '🤍'}
              </span>
            </button>
          </h5>

          <span className={`badge ${stockStatus === 'In Stock' ? 'bg-success' : 'bg-danger'} mb-2`}>
            {stockStatus}
          </span>

          <p className="card-text">{product.description}</p>
          <p className="card-text fw-bold">₹ {product.price}</p>

          <p className="mb-2">
            Rating: {'⭐'.repeat(rating)}{'☆'.repeat(5 - rating)}
          </p>

          <p className="text-muted" style={{ fontSize: '14px' }}>
            Added on: {formatDate(product.createdAt || Date.now())}
          </p>

          {stockStatus === 'In Stock' && (
            <button onClick={addToCart} className="btn btn-primary w-50 mt-2">
              Add to Cart
            </button>
          )}
        </div>
      </div>

      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="btn btn-secondary mb-5"
        style={{ width: '200px' }}
      >
        ← Back
      </button>
      <BackToTop />
    </div>
  );
}

export default ProductDetails;
