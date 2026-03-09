import React from 'react';
import { CartItemType } from '../types';

interface CartItemProps {
    item: CartItemType;
    onRemove: (id: number) => void;
    onUpdateQuantity: (id: number, quantity: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({ item, onRemove, onUpdateQuantity }) => {
    return (
        <div className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p>${item.price.toFixed(2)} x {item.quantity}</p>
                <div className="cart-item-actions">
                    <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
                    />
                    <button onClick={() => onRemove(item.id)} className="remove-btn">Remove</button>
                </div>
            </div>
        </div>
    );
};

export default CartItem;
