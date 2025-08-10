import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BackToTop from '../components/BackToTop';


function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', image: '', id: null });
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const request = form.id
      ? axios.put(`http://localhost:5000/api/products/${form.id}`, form)
      : axios.post('http://localhost:5000/api/products', form);

    request.then(() => {
      fetchProducts();
      setForm({ name: '', description: '', price: '', image: '', id: null });
    });
  };

  const handleEdit = (product) => {
    setForm({ ...product, id: product._id });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this product?")) {
      axios.delete(`http://localhost:5000/api/products/${id}`)
        .then(() => fetchProducts());
    }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h3>🛠️ Admin Dashboard</h3>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search product by name..."
        className="form-control mb-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Product Form */}
      <form className="mb-4" onSubmit={handleSubmit}>
        <div className="row g-2">
          <div className="col-md-3">
            <input type="text" name="name" value={form.name} onChange={handleChange} className="form-control" placeholder="Name" required />
          </div>
          <div className="col-md-3">
            <input type="text" name="description" value={form.description} onChange={handleChange} className="form-control" placeholder="Description" required />
          </div>
          <div className="col-md-2">
            <input type="number" name="price" value={form.price} onChange={handleChange} className="form-control" placeholder="Price" required />
          </div>
          <div className="col-md-2">
            <input type="text" name="image" value={form.image} onChange={handleChange} className="form-control" placeholder="Image URL" />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100">{form.id ? 'Update' : 'Add'}</button>
          </div>
        </div>
      </form>

      {/* Filtered List */}
      <ul className="list-group">
        {filtered.map(product => (
          <li key={product._id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{product.name}</strong> - ₹{product.price}
              <br />
              <small>{product.description}</small>
            </div>
            <div>
              <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(product)}>Edit</button>
              <button className="btn btn-sm btn-danger" onClick={() => handleDelete(product._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      <BackToTop />

    </div>
    
  );
}

export default AdminDashboard;
