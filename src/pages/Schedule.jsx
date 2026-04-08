import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import './Schedule.css';

export default function Schedule() {
    const { user } = useAuth();
    const [searchParams] = useSearchParams();
    const preselectedCounselor = searchParams.get('counselor');

    const [counselors, setCounselors] = useState([]);
    const [form, setForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        counselorId: preselectedCounselor || '',
        date: '',
        time: '',
        topic: '',
        notes: '',
    });

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCounselors = async () => {
            try {
                const data = await api.getCounselors();
                setCounselors(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchCounselors();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.bookAppointment({
                userId: user.id,
                counselorId: parseInt(form.counselorId),
                date: form.date,
                time: form.time,
                topic: form.topic
            });
            setSubmitted(true);
        } catch (err) {
            setError(err.message || 'Failed to book session. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const selectedCounselor = counselors.find((c) => c.id === parseInt(form.counselorId));

    if (submitted) {
        return (
            <div className="page">
                <div className="container">
                    <div className="success-state animate-fade-in-up">
                        <span className="success-icon">✅</span>
                        <h2>Session Scheduled!</h2>
                        <p>
                            Your session with <strong>{selectedCounselor?.user?.name || 'a counselor'}</strong> has
                            been scheduled for <strong>{form.date}</strong> at <strong>{form.time}</strong>.
                        </p>
                        <p className="success-note">
                            You will receive a confirmation email at <strong>{form.email}</strong> shortly.
                        </p>
                        <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
                            Schedule Another Session
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="container">
                <div className="page-header animate-fade-in-up">
                    <h1 className="section-title">
                        Schedule a <span className="text-gradient">Counseling Session</span>
                    </h1>
                    <p className="section-subtitle">
                        Book a one-on-one session with an expert counselor to discuss your career goals.
                    </p>
                </div>

                <div className="schedule-layout">
                    <form className="schedule-form glass-card animate-fade-in-up stagger-1" onSubmit={handleSubmit}>
                        {error && <div className="auth-error" style={{ marginBottom: '1.5rem' }}>{error}</div>}
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-input"
                                    placeholder="Enter your full name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    disabled
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    disabled
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Select Counselor</label>
                            <select
                                name="counselorId"
                                className="form-select"
                                value={form.counselorId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Choose a counselor...</option>
                                {counselors.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.user.name} — {c.specialization}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    className="form-input"
                                    value={form.date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Time</label>
                                <select
                                    name="time"
                                    className="form-select"
                                    value={form.time}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select time...</option>
                                    <option value="9:00 AM">9:00 AM</option>
                                    <option value="10:00 AM">10:00 AM</option>
                                    <option value="11:00 AM">11:00 AM</option>
                                    <option value="1:00 PM">1:00 PM</option>
                                    <option value="2:00 PM">2:00 PM</option>
                                    <option value="3:00 PM">3:00 PM</option>
                                    <option value="4:00 PM">4:00 PM</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Topic / Focus Area</label>
                            <input
                                type="text"
                                name="topic"
                                className="form-input"
                                placeholder="e.g., Resume review, Career transition, Interview prep"
                                value={form.topic}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Additional Notes (Optional)</label>
                            <textarea
                                name="notes"
                                className="form-textarea"
                                placeholder="Any specific questions or topics you'd like to discuss..."
                                value={form.notes}
                                onChange={handleChange}
                            />
                        </div>

                        <button type="submit" className="btn btn-gradient schedule-submit">
                            Schedule Session →
                        </button>
                    </form>

                    <div className="schedule-sidebar animate-fade-in-up stagger-2">
                        <div className="glass-card">
                            <h3 className="sidebar-title">💡 Tips for a Great Session</h3>
                            <ul className="tips-list">
                                <li>Prepare specific questions about your career goals</li>
                                <li>Have your resume or portfolio ready to share</li>
                                <li>Be open about your interests and concerns</li>
                                <li>Take notes during the session</li>
                                <li>Follow up on action items within a week</li>
                            </ul>
                        </div>

                        <div className="glass-card">
                            <h3 className="sidebar-title">📅 Session Format</h3>
                            <div className="sidebar-items">
                                <div className="sidebar-item">
                                    <span className="sidebar-item-label">Duration</span>
                                    <span className="sidebar-item-value">45 minutes</span>
                                </div>
                                <div className="sidebar-item">
                                    <span className="sidebar-item-label">Format</span>
                                    <span className="sidebar-item-value">Video Call</span>
                                </div>
                                <div className="sidebar-item">
                                    <span className="sidebar-item-label">Cost</span>
                                    <span className="sidebar-item-value" style={{ color: 'var(--accent-emerald)' }}>Free for Students</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
