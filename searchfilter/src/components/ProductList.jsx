import { useState, useEffect } from 'react';

export default function ProductList({ products }) {
  if (!products || products.length === 0) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img src={product.thumbnail} alt={product.title} />
          <div className="product-info">
            <h3>{product.title}</h3>
            <p className="description">{product.description}</p>
            <span className="price">${product.price}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
