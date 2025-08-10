import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <div className="card h-100 d-flex flex-column">
      <img
    src={product.image || 'https://via.placeholder.com/300'}
    className="card-img-top"
    alt={product.name}
    style={{ height: '200px', objectFit: 'contain' }}
  />
      <div className="card-body d-flex flex-column justify-content-between">
    <h5 className="card-title">{product.name}</h5>
        <p className="card-text">{product.description.slice(0, 80)}...</p>
        <h6 className="mt-auto">₹{product.price}</h6>
        <Link to={`/product/${product._id}`} className="btn btn-primary mt-2">View</Link>
      </div>
    </div>
  );
}

export default ProductCard;