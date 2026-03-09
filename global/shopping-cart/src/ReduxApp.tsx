import React from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, RootState, AppDispatch } from './redux/store';
import { addToCart, removeFromCart, updateQuantity, clearCart } from './redux/cartSlice';
import { products } from './data/products';
import ProductCard from './components/ProductCard';
import CartItem from './components/CartItem';
import Navbar from './components/Navbar';

const ReduxAppContent = () => {
    const items = useSelector((state: RootState) => state.cart.items);
    const dispatch = useDispatch<AppDispatch>();

    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div>
            <Navbar mode="Redux Toolkit" cartCount={totalItems} />
            <div className="container">
                <div className="products-section">
                    <h2>Products</h2>
                    <div className="product-grid">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAdd={(p) => dispatch(addToCart(p))}
                            />
                        ))}
                    </div>
                </div>
                <div className="cart-section">
                    <h2>Your Cart</h2>
                    {items.length === 0 ? (
                        <p>Your cart is empty.</p>
                    ) : (
                        <>
                            <div className="cart-items">
                                {items.map((item) => (
                                    <CartItem
                                        key={item.id}
                                        item={item}
                                        onRemove={(id) => dispatch(removeFromCart(id))}
                                        onUpdateQuantity={(id, quantity) => dispatch(updateQuantity({ id, quantity }))}
                                    />
                                ))}
                            </div>
                            <div className="cart-summary">
                                <h3>Total: ${totalPrice.toFixed(2)}</h3>
                                <button className="clear-btn" onClick={() => dispatch(clearCart())}>Clear Cart</button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const ReduxApp = () => {
    return (
        <Provider store={store}>
            <ReduxAppContent />
        </Provider>
    );
};

export default ReduxApp;
