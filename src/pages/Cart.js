import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackToTop from '../components/BackToTop';

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const rawCart = JSON.parse(localStorage.getItem('cart')) || [];
    const grouped = {};

    // Group by product ID and count quantity
    rawCart.forEach((item) => {
      if (grouped[item._id]) {
        grouped[item._id].quantity += 1;
      } else {
        grouped[item._id] = { ...item, quantity: 1 };
      }
    });

    setCartItems(Object.values(grouped));
  }, []);

  const updateCartStorage = (updatedCart) => {
    const expanded = updatedCart.flatMap(item =>
      Array(item.quantity).fill(item)
    );
    localStorage.setItem('cart', JSON.stringify(expanded));
  };

  const increaseQty = (index) => {
    const updated = [...cartItems];
    updated[index].quantity += 1;
    setCartItems(updated);
    updateCartStorage(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...cartItems];
    updated[index].quantity -= 1;

    if (updated[index].quantity <= 0) {
      updated.splice(index, 1);
    }

    setCartItems(updated);
    updateCartStorage(updated);
  };

  const getTotal = () =>
    cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div>
      <h3>🛒 Your Cart</h3>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {cartItems.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div className="d-flex flex-column">
                  <strong>{item.name}</strong>
                  <small>₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}</small>
                </div>

                <div className="d-flex align-items-center">
                  <button
                    className="btn btn-outline-secondary btn-sm me-2"
                    onClick={() => decreaseQty(index)}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="btn btn-outline-secondary btn-sm ms-2"
                    onClick={() => increaseQty(index)}
                  >
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <h5>Total: ₹{getTotal()}</h5>
          <button className="btn btn-primary" onClick={() => navigate('/payment')}>
  Proceed to Checkout
</button>
        </>
      )}
      <BackToTop />
    </div>
  );
}

export default Cart;
