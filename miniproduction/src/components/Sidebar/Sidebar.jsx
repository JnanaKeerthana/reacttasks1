import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, ShoppingBag, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
    const { logout, user } = useAuth();

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <div className="logo-icon">C</div>
                    <h2>CapDash</h2>
                </div>
            </div>

            <nav className="sidebar-nav">
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
                >
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>
                <NavLink
                    to="/users"
                    className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
                >
                    <Users size={20} />
                    <span>Users</span>
                </NavLink>
                <NavLink
                    to="/products"
                    className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
                >
                    <ShoppingBag size={20} />
                    <span>Products</span>
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <div className="user-info">
                    <div className="avatar">{user?.username?.[0]?.toUpperCase()}</div>
                    <div className="user-details">
                        <span className="name">{user?.username}</span>
                        <span className="role">{user?.role}</span>
                    </div>
                </div>
                <button className="logout-btn" onClick={logout}>
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
