import React from 'react';
import { useCartContext, CartProvider } from './context/CartContext';
import { products } from './data/products';
import ProductCard from './components/ProductCard';
import CartItem from './components/CartItem';
import Navbar from './components/Navbar';

const ContextAppContent = () => {
    const { state, dispatch } = useCartContext();

    const totalItems = state.items.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div>
            <Navbar mode="Context API" cartCount={totalItems} />
            <div className="container">
                <div className="products-section">
                    <h2>Products</h2>
                    <div className="product-grid">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAdd={(p) => dispatch({ type: 'ADD_TO_CART', payload: p })}
                            />
                        ))}
                    </div>
                </div>
                <div className="cart-section">
                    <h2>Your Cart</h2>
                    {state.items.length === 0 ? (
                        <p>Your cart is empty.</p>
                    ) : (
                        <>
                            <div className="cart-items">
                                {state.items.map((item) => (
                                    <CartItem
                                        key={item.id}
                                        item={item}
                                        onRemove={(id) => dispatch({ type: 'REMOVE_FROM_CART', payload: id })}
                                        onUpdateQuantity={(id, quantity) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } })}
                                    />
                                ))}
                            </div>
                            <div className="cart-summary">
                                <h3>Total: ${totalPrice.toFixed(2)}</h3>
                                <button className="clear-btn" onClick={() => dispatch({ type: 'CLEAR_CART' })}>Clear Cart</button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const ContextApp = () => {
    return (
        <CartProvider>
            <ContextAppContent />
        </CartProvider>
    );
};

export default ContextApp;
