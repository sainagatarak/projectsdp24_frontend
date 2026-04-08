import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

export default function Navbar() {
    const { isAdmin, isLoggedIn, user, logout } = useAuth();
    const { isDarkMode, toggleTheme } = useTheme();
    const location = useLocation();
    const navigate = useNavigate();

    // Don't show navbar on login/signup pages
    if (location.pathname === '/login' || location.pathname === '/signup') {
        return null;
    }

    const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

    const userLinks = [
        { path: '/', label: 'Home' },
        { path: '/careers', label: 'Careers' },
        { path: '/counselors', label: 'Counselors' },
        { path: '/resources', label: 'Resources' },
        { path: '/schedule', label: 'Schedule' },
        { path: '/profile', label: 'Profile' },
    ];

    const adminLinks = [
        { path: '/admin', label: 'Dashboard' },
        { path: '/admin/resources', label: 'Resources' },
        { path: '/admin/connections', label: 'Connections' },
        { path: '/profile', label: 'Profile' },
    ];

    const links = isAdmin ? adminLinks : userLinks;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container navbar-inner">
                <Link to={isAdmin ? '/admin' : '/'} className="navbar-brand">
                    <span className="brand-icon">🧭</span>
                    <span className="brand-text">Career<span className="text-gradient">Path</span></span>
                </Link>

                <div className="navbar-links">
                    {links.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${isActive(link.path) && (link.path !== '/' || location.pathname === '/') ? 'active' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="navbar-actions">
                    <button className="theme-toggle btn btn-secondary btn-sm" onClick={toggleTheme} style={{ marginRight: '1rem', borderRadius: '50%', padding: '0.5rem', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} aria-label="Toggle theme">
                        {isDarkMode ? '🌙' : '☀️'}
                    </button>

                    {isLoggedIn ? (
                        <div className="navbar-user">
                            <span className="navbar-user-avatar">👤</span>
                            <span className="navbar-user-name">{user?.name}</span>
                            <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="navbar-auth-btns">
                            <Link to="/login" className="btn btn-secondary btn-sm">Sign In</Link>
                            <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
