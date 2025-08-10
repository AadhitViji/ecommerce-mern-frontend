import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackToTop from '../components/BackToTop';

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlist(stored);
  }, []);

  const removeFromWishlist = (id) => {
    const updated = wishlist.filter(p => p._id !== id);
    setWishlist(updated);
    localStorage.setItem('wishlist', JSON.stringify(updated));
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Your Wishlist</h3>
      <div className="row">
        {wishlist.length === 0 ? (
          <p>No products in wishlist.</p>
        ) : (
          wishlist.map(product => (
            <div className="col-md-4 mb-3" key={product._id}>
              <div className="card h-100">
                <img
                  src={product.image || 'https://via.placeholder.com/200'}
                  className="card-img-top"
                  alt={product.name}
                  style={{ height: '200px', objectFit: 'contain' }}
                  onClick={() => navigate(`/product/${product._id}`)}
                />
                <div className="card-body">
                  <h5>{product.name}</h5>
                  <p>₹ {product.price}</p>
                  <button onClick={() => removeFromWishlist(product._id)} className="btn btn-danger btn-sm">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <BackToTop />
    </div>
  );
}

export default Wishlist;
