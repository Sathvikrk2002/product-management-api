import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, deleteProduct } from '../services/api';
import { Plus, Edit2, Trash2, Search, Package } from 'lucide-react';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const loadProducts = async () => {
    try {
      const data = await getProducts(page, 10, search);
      setProducts(data.content || []);
      setTotalPages(data.totalPages || 0);
    } catch (err) {
      console.error("Failed to load products", err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [page, search]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
      loadProducts();
    }
  };

  return (
    <div>
      <div className="search-bar">
        <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
          <Search size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            className="form-control search-input" 
            placeholder="Search products..." 
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            style={{ paddingLeft: '40px', maxWidth: '100%' }}
          />
        </div>
        <Link to="/create" className="btn btn-primary">
          <Plus size={20} /> Add Product
        </Link>
      </div>

      {products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <Package size={64} style={{ opacity: 0.2, marginBottom: '1rem' }} />
          <h2>No products found</h2>
        </div>
      ) : (
        <div className="grid">
          {products.map(product => (
            <div key={product.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ aspectRatio: '4 / 3', margin: '-1.5rem -1.5rem 1.5rem -1.5rem', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderTopLeftRadius: '16px', borderTopRightRadius: '16px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.4))' }} onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                ) : null}
                <div style={{ display: product.imageUrl ? 'none' : 'flex', color: 'var(--text-muted)' }}>
                  <Package size={48} style={{ opacity: 0.5 }} />
                </div>
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{product.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', minHeight: '40px' }}>
                {product.description?.length > 100 ? `${product.description.substring(0, 100)}...` : product.description || 'No description'}
              </p>
              <div className="product-price">₹{parseFloat(product.price).toFixed(2)}</div>
              <div className="product-meta">
                <span>Stock: {product.stockQuantity}</span>
                <span>Added: {new Date(product.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="card-actions">
                <Link to={`/edit/${product.id}`} className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
                  <Edit2 size={16} /> Edit
                </Link>
                <button onClick={() => handleDelete(product.id)} className="btn btn-danger" style={{ padding: '0.6rem' }}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '3rem' }}>
          <button 
            className="btn btn-secondary" 
            disabled={page === 0} 
            onClick={() => setPage(p => p - 1)}>
            Previous
          </button>
          <span style={{ display: 'flex', alignItems: 'center' }}>Page {page + 1} of {totalPages}</span>
          <button 
            className="btn btn-secondary" 
            disabled={page >= totalPages - 1} 
            onClick={() => setPage(p => p + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;
