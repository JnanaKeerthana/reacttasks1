import React from 'react';

const Navbar = ({ cartCount }) => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="logo-icon">🛍️</span> ShopLift
      </div>
      <div className="navbar-cart">
        <span className="cart-icon">🛒</span>
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </div>
    </nav>
  );
};

export default Navbar;
