import React from 'react';

interface NavbarProps {
    mode: string;
    cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ mode, cartCount }) => {
    return (
        <nav className="navbar">
            <h1>Shopping Cart ({mode})</h1>
            <div className="cart-icon">
                🛒 <span className="badge">{cartCount}</span>
            </div>
        </nav>
    );
};

export default Navbar;
