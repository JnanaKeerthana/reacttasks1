import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, ShieldCheck } from 'lucide-react';
import { products } from '../data/products';

const ProductDetails = () => {
    // Use useParams to access dynamic route parameters
    const { id } = useParams();

    // Find the specific product by ID
    const product = products.find((p) => p.id === id);

    if (!product) {
        return (
            <div className="page-container not-found">
                <h2>Product not found</h2>
                <p style={{ color: 'var(--text-secondary)' }}>The item you are looking for does not exist.</p>
                <Link to="/products" className="btn">Browse Products</Link>
            </div>
        );
    }

    return (
        <div className="page-container">
            <Link to="/products" className="back-link">
                <ArrowLeft size={18} />
                Back to Products
            </Link>

            <div className="product-details">
                <div className="details-image">
                    {product.imageIcon}
                </div>

                <div className="details-info">
                    <h1 className="details-title">{product.name}</h1>
                    <p className="details-price">${product.price}</p>
                    <p className="details-desc">{product.description}</p>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button className="btn" style={{ flex: 1, justifyContent: 'center' }}>
                            <ShoppingCart size={20} />
                            Add to Cart
                        </button>
                    </div>

                    <div style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        <ShieldCheck size={20} style={{ color: '#3fb950' }} />
                        <span>5-year warranty included. Free shipping worldwide.</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
