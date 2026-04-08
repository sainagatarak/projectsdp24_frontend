import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { api } from '../services/api';
import './Auth.css';

export default function Login() {
    const { login } = useAuth();
    const { isDarkMode, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const data = await api.login({
                email: form.email,
                password: form.password,
            });
            login(data);
            navigate('/');
        } catch (err) {
            setError(err.message || 'Invalid email or password.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <button className="theme-toggle btn btn-secondary btn-sm" onClick={toggleTheme} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', borderRadius: '50%', padding: '0.5rem', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }} aria-label="Toggle theme">
                {isDarkMode ? '🌙' : '☀️'}
            </button>
            <div className="auth-container animate-fade-in-up">
                {/* Left - Branding */}
                <div className="auth-branding">
                    <div className="auth-brand-content">
                        <Link to="/" className="auth-logo">
                            <span className="brand-icon">🧭</span>
                            <span>Career<span className="text-gradient">Path</span></span>
                        </Link>
                        <h1 className="auth-brand-title">
                            Welcome<br />Back
                        </h1>
                        <p className="auth-brand-desc">
                            Sign in to access your personalized career guidance, scheduled sessions, and resources.
                        </p>
                        <div className="auth-brand-stats">
                            <div className="auth-brand-stat">
                                <span className="auth-stat-value">2,800+</span>
                                <span className="auth-stat-label">Students</span>
                            </div>
                            <div className="auth-brand-stat">
                                <span className="auth-stat-value">12</span>
                                <span className="auth-stat-label">Counselors</span>
                            </div>
                            <div className="auth-brand-stat">
                                <span className="auth-stat-value">98%</span>
                                <span className="auth-stat-label">Satisfaction</span>
                            </div>
                        </div>
                    </div>
                    <div className="auth-orb auth-orb-1"></div>
                    <div className="auth-orb auth-orb-2"></div>
                </div>

                {/* Right - Form */}
                <div className="auth-form-section">
                    <div className="auth-form-wrapper">
                        <h2 className="auth-form-title">Sign In</h2>
                        <p className="auth-form-subtitle">Enter your credentials to continue</p>

                        {error && <div className="auth-error">{error}</div>}

                        <form className="auth-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Email Address</label>
                                <div className="auth-input-wrapper">
                                    <span className="auth-input-icon">✉️</span>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-input auth-input"
                                        placeholder="you@example.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Password</label>
                                <div className="auth-input-wrapper">
                                    <span className="auth-input-icon">🔒</span>
                                    <input
                                        type="password"
                                        name="password"
                                        className="form-input auth-input"
                                        placeholder="Enter your password"
                                        value={form.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="auth-options">
                                <label className="auth-checkbox">
                                    <input type="checkbox" />
                                    <span>Remember me</span>
                                </label>
                                <a href="#" className="auth-link">Forgot password?</a>
                            </div>

                            <button type="submit" className="btn btn-gradient auth-submit" disabled={loading}>
                                {loading ? (
                                    <span className="auth-spinner"></span>
                                ) : (
                                    'Sign In →'
                                )}
                            </button>
                        </form>

                        <div className="auth-divider">
                            <span>or continue with</span>
                        </div>

                        <div className="auth-social">
                            <button className="btn btn-secondary auth-social-btn">
                                <span>🔵</span> Google
                            </button>
                            <button className="btn btn-secondary auth-social-btn">
                                <span>⚫</span> GitHub
                            </button>
                        </div>

                        <p className="auth-footer-text">
                            Don't have an account?{' '}
                            <Link to="/signup" className="auth-link">Sign Up</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
