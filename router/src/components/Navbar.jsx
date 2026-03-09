import { NavLink, Link } from 'react-router-dom';
import { PackageSearch } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo">
                <PackageSearch className="icon" size={28} />
                <span>QuantumShop</span>
            </Link>
            <div className="nav-links">
                <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Home
                </NavLink>
                <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    About
                </NavLink>
                <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Products
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;
