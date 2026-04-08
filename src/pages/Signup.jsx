import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { api } from '../services/api';
import './Auth.css';

export default function Signup() {
    const { login } = useAuth();
    const { isDarkMode, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'student',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        if (e.target.name === 'document') {
            setForm({ ...form, document: e.target.files[0] });
        } else {
            setForm({ ...form, [e.target.name]: e.target.value });
        }
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (form.password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Check if document is provided
            if (!form.document) {
                setError('Please upload your resume or highest degree certificate.');
                setLoading(false);
                return;
            }

            // Create form data to handle both text and file
            const formData = new FormData();
            formData.append('document', form.document);

            // Assuming our api layer now supports a multi-step or formData register
            const data = await api.register({
                name: form.name,
                email: form.email,
                password: form.password,
                role: form.role === 'professional' ? 'COUNSELOR' : 'USER',
                documentPath: form.document.name // Mocking actual upload first for UI
            });
            
            // Note: In real setup, we'd post formData to upload endpoint, 
            // then post the returned path to register endpoint. 

            // Don't auto-login if they are pending (but the UI handles this or API does)
            if (data.message && data.message.includes("pending")) {
                 alert("Registration successful! Your account is pending admin approval.");
                 navigate('/login');
            } else {
                login(data);
                navigate('/');
            }
        } catch (err) {
            setError(err.message || 'Registration failed. Try again.');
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
                <div className="auth-branding auth-branding-signup">
                    <div className="auth-brand-content">
                        <Link to="/" className="auth-logo">
                            <span className="brand-icon">🧭</span>
                            <span>Career<span className="text-gradient">Path</span></span>
                        </Link>
                        <h1 className="auth-brand-title">
                            Start Your<br />Journey
                        </h1>
                        <p className="auth-brand-desc">
                            Join thousands of students who have discovered their dream career path through expert guidance.
                        </p>
                        <div className="auth-features">
                            <div className="auth-feature">
                                <span className="auth-feature-icon">🎯</span>
                                <div>
                                    <h4>Explore Career Paths</h4>
                                    <p>Browse curated paths across 6+ industries</p>
                                </div>
                            </div>
                            <div className="auth-feature">
                                <span className="auth-feature-icon">👩‍💼</span>
                                <div>
                                    <h4>Expert Counselors</h4>
                                    <p>Connect with industry professionals</p>
                                </div>
                            </div>
                            <div className="auth-feature">
                                <span className="auth-feature-icon">📚</span>
                                <div>
                                    <h4>Free Resources</h4>
                                    <p>Articles, guides, and videos to upskill</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="auth-orb auth-orb-1"></div>
                    <div className="auth-orb auth-orb-2"></div>
                </div>

                {/* Right - Form */}
                <div className="auth-form-section">
                    <div className="auth-form-wrapper">
                        <h2 className="auth-form-title">Create Account</h2>
                        <p className="auth-form-subtitle">Fill in your details to get started</p>

                        {error && <div className="auth-error">{error}</div>}

                        <form className="auth-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <div className="auth-input-wrapper">
                                    <span className="auth-input-icon">👤</span>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-input auth-input"
                                        placeholder="Enter your full name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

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

                            <div className="form-row-auth">
                                <div className="form-group">
                                    <label className="form-label">Password</label>
                                    <div className="auth-input-wrapper">
                                        <span className="auth-input-icon">🔒</span>
                                        <input
                                            type="password"
                                            name="password"
                                            className="form-input auth-input"
                                            placeholder="Min 6 characters"
                                            value={form.password}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Confirm Password</label>
                                    <div className="auth-input-wrapper">
                                        <span className="auth-input-icon">🔒</span>
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            className="form-input auth-input"
                                            placeholder="Repeat password"
                                            value={form.confirmPassword}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                                <label className="form-label">Upload Resume / Certificate (PDF/DOCX)</label>
                                <div className="auth-input-wrapper file-input-wrapper">
                                    <span className="auth-input-icon">📄</span>
                                    <input
                                        type="file"
                                        name="document"
                                        accept=".pdf,.doc,.docx"
                                        className="form-input auth-input"
                                        onChange={handleChange}
                                        required
                                        style={{ padding: "8px 12px 8px 40px", fontSize: "0.9rem" }}
                                    />
                                </div>
                                <small style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginTop: "4px", display: "inline-block" }}>
                                    Required for background check and admin approval.
                                </small>
                            </div>

                            <div className="form-group">
                                <label className="form-label">I am a...</label>
                                <div className="auth-role-select">
                                    <button
                                        type="button"
                                        className={`auth-role-btn ${form.role === 'student' ? 'active' : ''}`}
                                        onClick={() => setForm({ ...form, role: 'student' })}
                                    >
                                        🎓 Student
                                    </button>
                                    <button
                                        type="button"
                                        className={`auth-role-btn ${form.role === 'professional' ? 'active' : ''}`}
                                        onClick={() => setForm({ ...form, role: 'professional' })}
                                    >
                                        💼 Professional
                                    </button>
                                </div>
                            </div>

                            <label className="auth-checkbox">
                                <input type="checkbox" required />
                                <span>I agree to the <a href="#" className="auth-link">Terms of Service</a> and <a href="#" className="auth-link">Privacy Policy</a></span>
                            </label>

                            <button type="submit" className="btn btn-gradient auth-submit" disabled={loading}>
                                {loading ? (
                                    <span className="auth-spinner"></span>
                                ) : (
                                    'Create Account →'
                                )}
                            </button>
                        </form>

                        <div className="auth-divider">
                            <span>or sign up with</span>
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
                            Already have an account?{' '}
                            <Link to="/login" className="auth-link">Sign In</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
