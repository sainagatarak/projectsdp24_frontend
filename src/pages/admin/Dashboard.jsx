import { useState, useEffect } from 'react';
import StatCard from '../../components/StatCard';
import { engagementStats, scheduledSessions } from '../../data';
import { api } from '../../services/api';
import './Dashboard.css';

export default function Dashboard() {
    const stats = engagementStats;
    const recentSessions = scheduledSessions.slice(0, 5);
    const [pendingUsers, setPendingUsers] = useState([]);
    const [pendingMediations, setPendingMediations] = useState([]);
    const [meetingLinks, setMeetingLinks] = useState({});
    
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [usersData, mediationsData] = await Promise.all([
                    api.getPendingUsers(),
                    api.getAppointmentsForMediation()
                ]);
                setPendingUsers(usersData);
                setPendingMediations(mediationsData);
            } catch (err) {
                console.error("Failed to fetch dashboard data", err);
            }
        };
        fetchDashboardData();
    }, []);

    const handleApprove = async (id) => {
        try {
            await api.approveUser(id);
            setPendingUsers(pendingUsers.filter(u => u.id !== id));
        } catch (err) {
            console.error("Failed to approve user", err);
        }
    };

    const handleReject = async (id) => {
        try {
            await api.rejectUser(id);
            setPendingUsers(pendingUsers.filter(u => u.id !== id));
        } catch (err) {
            console.error("Failed to reject user", err);
        }
    };

    const handleLinkChange = (id, link) => {
        setMeetingLinks({ ...meetingLinks, [id]: link });
    };

    const handleMediate = async (id) => {
        if (!meetingLinks[id]) {
            alert("Please provide a meeting link first.");
            return;
        }
        try {
            await api.mediateAppointment(id, meetingLinks[id]);
            setPendingMediations(pendingMediations.filter(m => m.id !== id));
            setMeetingLinks({ ...meetingLinks, [id]: '' });
        } catch (err) {
            console.error("Failed to mediate appointment", err);
        }
    };

    const maxActivity = Math.max(...stats.monthlyActivity.map((m) => m.users));

    return (
        <div className="page">
            <div className="container">
                <div className="page-header animate-fade-in-up">
                    <h1 className="section-title">
                        Admin <span className="text-gradient">Dashboard</span>
                    </h1>
                    <p className="section-subtitle">
                        Overview of platform engagement, user activity, and session statistics.
                    </p>
                </div>

                {/* Stat Cards */}
                <div className="grid-4 dashboard-stats animate-fade-in-up stagger-1">
                    <StatCard icon="👥" value={stats.totalUsers.toLocaleString()} label="Total Users" trend={stats.userGrowth} color="blue" />
                    <StatCard icon="📅" value={stats.totalSessions.toLocaleString()} label="Sessions" trend={stats.sessionGrowth} color="purple" />
                    <StatCard icon="📚" value={stats.totalResources} label="Resources" trend={stats.resourceGrowth} color="emerald" />
                    <StatCard icon="⭐" value={stats.satisfactionRate} label="Satisfaction" color="amber" />
                </div>

                <div className="dashboard-grid">
                    {/* Activity Chart */}
                    <div className="glass-card animate-fade-in-up stagger-2">
                        <h3 className="dashboard-card-title">📊 Monthly Activity</h3>
                        <div className="chart">
                            {stats.monthlyActivity.map((m) => (
                                <div key={m.month} className="chart-bar-group">
                                    <div className="chart-bars">
                                        <div
                                            className="chart-bar chart-bar-users"
                                            style={{ height: `${(m.users / maxActivity) * 100}%` }}
                                        >
                                            <span className="chart-bar-tooltip">{m.users}</span>
                                        </div>
                                        <div
                                            className="chart-bar chart-bar-sessions"
                                            style={{ height: `${(m.sessions / maxActivity) * 100}%` }}
                                        >
                                            <span className="chart-bar-tooltip">{m.sessions}</span>
                                        </div>
                                    </div>
                                    <span className="chart-label">{m.month}</span>
                                </div>
                            ))}
                        </div>
                        <div className="chart-legend">
                            <span className="legend-item"><span className="legend-dot legend-users"></span> Users</span>
                            <span className="legend-item"><span className="legend-dot legend-sessions"></span> Sessions</span>
                        </div>
                    </div>

                    {/* Top Categories */}
                    <div className="glass-card animate-fade-in-up stagger-3">
                        <h3 className="dashboard-card-title">🏆 Top Categories</h3>
                        <div className="category-list">
                            {stats.topCategories.map((cat) => (
                                <div key={cat.name} className="category-item">
                                    <div className="category-info">
                                        <span className="category-name">{cat.name}</span>
                                        <span className="category-percent">{cat.percentage}%</span>
                                    </div>
                                    <div className="category-bar-bg">
                                        <div
                                            className="category-bar-fill"
                                            style={{ width: `${cat.percentage}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Pending Approvals Section */}
                <div className="section animate-fade-in-up stagger-4" style={{ marginBottom: "2rem" }}>
                    <h3 className="dashboard-card-title" style={{ color: "var(--accent-amber)" }}>⏳ Pending Approvals</h3>
                    <div className="table-wrapper">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Role</th>
                                    <th>Document</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendingUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: "center", color: "var(--text-muted)" }}>No pending approvals</td>
                                    </tr>
                                ) : (
                                    pendingUsers.map(user => (
                                        <tr key={user.id}>
                                            <td>{user.name}</td>
                                            <td>{user.role}</td>
                                            <td>
                                                {user.documentPath ? (
                                                    <a href={`http://localhost:8080/uploads/${user.documentPath}`} target="_blank" rel="noreferrer" className="auth-link">View Document</a>
                                                ) : (
                                                    "No Document"
                                                )}
                                            </td>
                                            <td>
                                                <button onClick={() => handleApprove(user.id)} className="btn btn-sm btn-gradient" style={{ marginRight: '0.5rem', background: 'var(--accent-emerald)' }}>Approve</button>
                                                <button onClick={() => handleReject(user.id)} className="btn btn-sm btn-secondary" style={{ color: 'var(--accent-rose)' }}>Reject</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pending Mediation (Appointments) Section */}
                <div className="section animate-fade-in-up stagger-4" style={{ marginBottom: "2rem" }}>
                    <h3 className="dashboard-card-title" style={{ color: "var(--accent-purple)" }}>🔗 Admin Mediation (Provide Meeting Links)</h3>
                    <div className="table-wrapper">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Counselor</th>
                                    <th>Date & Time</th>
                                    <th>Assignment</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendingMediations.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: "center", color: "var(--text-muted)" }}>No accepted classes pending mediation.</td>
                                    </tr>
                                ) : (
                                    pendingMediations.map(mediation => (
                                        <tr key={mediation.id}>
                                            <td>{mediation.user?.name || 'Unknown User'}</td>
                                            <td>{mediation.counselor?.name || 'Unknown Counselor'}</td>
                                            <td>{mediation.appointmentDate} at {mediation.appointmentTime}</td>
                                            <td>
                                                <input 
                                                    type="text" 
                                                    placeholder="Enter Meeting URI (e.g. zoom.us/j/123)"
                                                    value={meetingLinks[mediation.id] || ''}
                                                    onChange={(e) => handleLinkChange(mediation.id, e.target.value)}
                                                    className="form-input"
                                                    style={{ padding: "6px 10px", width: "100%", fontSize: "0.85rem" }}
                                                />
                                            </td>
                                            <td>
                                                <button onClick={() => handleMediate(mediation.id)} className="btn btn-sm btn-gradient" style={{ background: 'var(--accent-blue)', whiteSpace: "nowrap" }}>
                                                    Send Link
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Sessions */}
                <div className="section animate-fade-in-up stagger-4">
                    <h3 className="dashboard-card-title">📅 Recent Sessions</h3>
                    <div className="table-wrapper">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Counselor</th>
                                    <th>Date</th>
                                    <th>Time</th>
                                    <th>Topic</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentSessions.map((session) => (
                                    <tr key={session.id}>
                                        <td>{session.studentName}</td>
                                        <td>{session.counselorName}</td>
                                        <td>{session.date}</td>
                                        <td>{session.time}</td>
                                        <td>{session.topic}</td>
                                        <td>
                                            <span className={`badge ${session.status === 'completed' ? 'badge-emerald' : 'badge-amber'}`}>
                                                {session.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
