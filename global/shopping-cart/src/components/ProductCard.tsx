import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
    onAdd: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
    return (
        <div className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">${product.price.toFixed(2)}</p>
            <button onClick={() => onAdd(product)}>Add to Cart</button>
        </div>
    );
};

export default ProductCard;
