import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import './Profile.css';

export default function Profile() {
    const { user } = useAuth();
    const [form, setForm] = useState({
        education: '',
        skills: '',
        interests: ''
    });
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            if (!user?.id) return;
            try {
                const [profile, userAppointments] = await Promise.all([
                    api.getProfile(user.id),
                    api.getUserAppointments(user.id)
                ]);
                if (profile) {
                    setForm({
                        education: profile.education || '',
                        skills: profile.skills || '',
                        interests: profile.interests || ''
                    });
                }
                if (userAppointments) {
                    setAppointments(userAppointments);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [user]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setMessage('');
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');
        setError('');

        try {
            await api.saveProfile({
                userId: user.id,
                ...form
            });
            setMessage('Profile updated successfully! ✨');
        } catch (err) {
            setError('Failed to update profile. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="page"><div className="container"><p>Loading profile...</p></div></div>
    );

    return (
        <div className="page">
            <div className="container">
                <div className="page-header animate-fade-in-up">
                    <h1 className="section-title">
                        Your <span className="text-gradient">Profile</span>
                    </h1>
                    <p className="section-subtitle">
                        Complete your profile to get better career guidance recommendations.
                    </p>
                </div>

                <div className="profile-container animate-fade-in-up stagger-1">
                    <div className="glass-card profile-card">
                        <div className="profile-header">
                            <div className="profile-avatar">👤</div>
                            <div className="profile-info">
                                <h2>{user?.name}</h2>
                                <p>{user?.email}</p>
                                <span className={`badge badge-emerald`}>{user?.role}</span>
                            </div>
                        </div>

                        <form className="profile-form" onSubmit={handleSubmit}>
                            {message && <div className="profile-success">{message}</div>}
                            {error && <div className="profile-error">{error}</div>}

                            <div className="form-group">
                                <label className="form-label">Education Background</label>
                                <textarea
                                    name="education"
                                    className="form-textarea"
                                    placeholder="e.g., B.Tech in Computer Science, Year of Graduation..."
                                    value={form.education}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Professional Skills</label>
                                <textarea
                                    name="skills"
                                    className="form-textarea"
                                    placeholder="e.g., Java, React, SQL, Problem Solving..."
                                    value={form.skills}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Areas of Interest</label>
                                <textarea
                                    name="interests"
                                    className="form-textarea"
                                    placeholder="e.g., Software Development, AI, Backend Engineering..."
                                    value={form.interests}
                                    onChange={handleChange}
                                />
                            </div>

                            <button type="submit" className="btn btn-gradient profile-submit" disabled={saving}>
                                {saving ? 'Saving...' : 'Update Profile →'}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="section animate-fade-in-up stagger-2" style={{ marginTop: "3rem" }}>
                    <h3 className="dashboard-card-title">📅 My Appointments</h3>
                    <div className="table-wrapper">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Counselor</th>
                                    <th>Date & Time</th>
                                    <th>Status</th>
                                    <th>Meeting Link</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: "center", color: "var(--text-muted)" }}>You have no scheduled appointments.</td>
                                    </tr>
                                ) : (
                                    appointments.map((appointment) => (
                                        <tr key={appointment.id}>
                                            <td>{appointment.counselor?.user?.name || 'Unknown Counselor'}</td>
                                            <td>{appointment.appointmentDate} at {appointment.appointmentTime}</td>
                                            <td>
                                                <span className={`badge ${appointment.status === 'CONFIRMED' ? 'badge-emerald' : 'badge-amber'}`}>
                                                    {appointment.status.replace("_", " ")}
                                                </span>
                                            </td>
                                            <td>
                                                {appointment.status === 'CONFIRMED' && appointment.meetingLink ? (
                                                    <a href={appointment.meetingLink.startsWith('http') ? appointment.meetingLink : `https://${appointment.meetingLink}`} target="_blank" rel="noreferrer" className="auth-link">
                                                        Join Meeting
                                                    </a>
                                                ) : appointment.status === 'ACCEPTED' ? (
                                                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Awaiting Admin Mediation</span>
                                                ) : (
                                                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Counselor Review</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
