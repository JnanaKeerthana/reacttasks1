import { useState } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import { productsData } from './data/products';
import './App.css';

function App() {
  // LIFTED STATE: The cart state is held in the parent component (App)
  // so it can be passed down to both Navbar (to show count) 
  // and ProductCard (to add items to it).
  const [cart, setCart] = useState([]);

  // Function to add item to cart, passed down as prop
  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);

    // Toast notification
    const toast = document.createElement('div');
    toast.className = 'val-toast';
    toast.textContent = `Added ${product.name} to cart!`;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('out');
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  };

  return (
    <div className="app-container">
      {/* Passing derived state (cart.length) down to Navbar */}
      <Navbar cartCount={cart.length} />

      <main className="main-content">
        <div className="welcome-banner">
          <h1>Welcome to ShopLift</h1>
          <p>Experience the power of <strong>React State Lifting</strong> in action. The state lives here in the 'App' and is drilled down to the Navbar and Product components.</p>
        </div>

        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <span className="products-count">{productsData.length} items</span>
        </div>

        <div className="products-grid">
          {productsData.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart} // Passing the update function down as prop
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
