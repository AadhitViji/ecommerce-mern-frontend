import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BackToTop from '../components/BackToTop';

function Payment() {
  const navigate = useNavigate();
  const [method, setMethod] = useState('');
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    if (storedCart.length === 0) {
      alert('Cart is empty!');
      navigate('/');
    } else {
      setCart(storedCart);
    }
  }, [navigate]);

  const getTotal = () =>
    cart.reduce((sum, item) => sum + item.price, 0);

  const handlePayment = () => {
    if (!method) {
      alert('Please select a payment method.');
      return;
    }

    // Create new order
    const newOrder = {
      id: Date.now(),
      items: cart,
      total: getTotal(),
      method,
      status: "Processing",
      createdAt: new Date().toLocaleString()
    };

    // Save to localStorage
    const previousOrders = JSON.parse(localStorage.getItem('orders')) || [];
    const updatedOrders = [newOrder, ...previousOrders];
    localStorage.setItem('orders', JSON.stringify(updatedOrders));

    // Clear cart
    localStorage.removeItem('cart');
    alert(`Payment successful via ${method}!`);

    navigate('/');
  };

  return (
    <div>
      <h3>💳 Payment Page</h3>
      <p><strong>Total:</strong> ₹{getTotal()}</p>

      <div className="mb-3">
        <label className="form-label">Choose Payment Method:</label>
        <select
          className="form-select"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          <option value="">-- Select --</option>
          <option value="UPI">UPI</option>
          <option value="Credit Card">Credit Card</option>
          <option value="Cash on Delivery">Cash on Delivery</option>
        </select>
      </div>

      <button className="btn btn-success" onClick={handlePayment}>
        Pay Now
      </button>
      <BackToTop />
    </div>
  );
}

export default Payment;
