import React from 'react';

function Footer() {
  return (
    <footer className="bg-dark text-light mt-5 py-4">
      <div className="container">
        <div className="row">
          {/* Contact Info */}
          <div className="col-md-3">
            <h5>Contact</h5>
            <p>Email: support@myshope.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Address: ABC, Puthenthope, Thiruvanandhapuram, Kerala</p>
          </div>

          {/* Product Links */}
          <div className="col-md-3">
            <h5>Products</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">All Products</a></li>
              <li><a href="/cart" className="text-light text-decoration-none">Cart</a></li>
              <li><a href="/wishlist" className="text-light text-decoration-none">Wishlist</a></li>
              <li><a href="/orders" className="text-light text-decoration-none">Orders</a></li>
              <li><a href="/admin" className="text-light text-decoration-none">Admin Panel</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-md-3">
            <h5>Follow Us</h5>
            <ul className="list-unstyled">
        <li><button className="btn btn-link text-light p-0 text-decoration-none">Facebook</button></li>
        <li><button className="btn btn-link text-light p-0 text-decoration-none">Instagram</button></li>
        <li><button className="btn btn-link text-light p-0 text-decoration-none">Twitter</button></li>
        <li><button className="btn btn-link text-light p-0 text-decoration-none">Youtube</button></li>  
            </ul>
          </div>

          {/* About */}
          <div className="col-md-3">
            <h5>About</h5>
            <p>MyShope is a demo eCommerce site built using the MERN stack.</p>
          </div>
        </div>

        <hr className="bg-light" />
        <p className="text-center mb-0">© {new Date().getFullYear()} MyShope. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;