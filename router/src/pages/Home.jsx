import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="page-container hero">
            <h1>
                Next-Generation <br />
                Gaming Gear
            </h1>
            <p>
                Elevate your setup with our premium, cutting-edge peripherals designed for absolute precision and zero latency. Experience the future of gaming.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <Link to="/products" className="btn">
                    <Sparkles size={18} />
                    Explore Products
                </Link>
                <Link to="/about" className="btn-secondary">
                    Learn More <ArrowRight size={18} />
                </Link>
            </div>
        </div>
    );
};

export default Home;
