import { useState, useEffect, useMemo } from 'react';
import ProductList from './components/ProductList';
import SearchBar from './components/SearchBar';
import './index.css';

function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch products
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=20');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchProducts();
  }, []); // Run once on mount

  // Derived state: filter products based on search query
  const filteredProducts = useMemo(() => {
    if (!query) return products;

    const lowercasedQuery = query.toLowerCase();
    return products.filter(product =>
      product.title.toLowerCase().includes(lowercasedQuery) ||
      product.description.toLowerCase().includes(lowercasedQuery)
    );
  }, [products, query]);

  return (
    <div className="app-container">
      <header>
        <h1>Product Search</h1>
      </header>

      <main>
        <SearchBar query={query} setQuery={setQuery} />

        {error ? (
          <div className="error">{error}</div>
        ) : filteredProducts.length === 0 && products.length > 0 ? (
          <div className="loading">No products found for "{query}"</div>
        ) : (
          <ProductList products={filteredProducts} />
        )}
      </main>
    </div>
  );
}

export default App;
