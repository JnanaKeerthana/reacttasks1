import { Link } from 'react-router-dom';
import { products } from '../data/products';

const Products = () => {
    return (
        <div className="page-container">
            <div className="products-header">
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Our Products</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Discover our premium selection of gaming gear.</p>
            </div>

            <div className="products-grid">
                {products.map((product) => (
                    <Link to={`/products/${product.id}`} key={product.id} className="product-card">
                        <div className="product-image-placeholder">
                            {product.imageIcon}
                        </div>
                        <div className="product-info">
                            <h2 className="product-title">{product.name}</h2>
                            <p className="product-desc">{product.description}</p>
                            <div className="product-footer">
                                <span className="product-price">${product.price}</span>
                                <span style={{ color: 'var(--accent-color)', fontSize: '0.9rem', fontWeight: '500' }}>View Details</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Products;
