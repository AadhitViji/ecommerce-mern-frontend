import React, { useEffect, useState } from 'react';
import BackToTop from '../components/BackToTop';

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('orders')) || [];
    setOrders(saved);
  }, []);

  return (
    <div>
      <h3>📦 Your Orders</h3>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <div className="list-group">
          {orders.map((order, i) => (
            <div key={order.id} className="list-group-item mb-3">
              <h5>🧾 Order #{order.id}</h5>
              <p><strong>Status:</strong> {order.status}</p>
              <p><strong>Payment Method:</strong> {order.method}</p>
              <p><strong>Order Date:</strong> {order.createdAt}</p>
              <p><strong>Total:</strong> ₹{order.total}</p>
              <ul>
                {order.items.map((item, index) => (
                  <li key={index}>{item.name} – ₹{item.price}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      <BackToTop />
    </div>
  );
}

export default Orders;