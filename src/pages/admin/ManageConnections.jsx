import { useState } from 'react';
import { scheduledSessions as initialSessions, counselors } from '../../data';
import './ManageConnections.css';

export default function ManageConnections() {
    const [sessions, setSessions] = useState(initialSessions);
    const [filter, setFilter] = useState('all');

    const filtered = filter === 'all' ? sessions : sessions.filter((s) => s.status === filter);

    const handleStatusChange = (id, newStatus) => {
        setSessions(sessions.map((s) =>
            s.id === id ? { ...s, status: newStatus } : s
        ));
    };

    const upcomingCount = sessions.filter((s) => s.status === 'upcoming').length;
    const completedCount = sessions.filter((s) => s.status === 'completed').length;

    return (
        <div className="page">
            <div className="container">
                <div className="page-header animate-fade-in-up">
                    <h1 className="section-title">
                        Manage <span className="text-gradient">Connections</span>
                    </h1>
                    <p className="section-subtitle">
                        View and manage student-counselor connections and scheduled sessions.
                    </p>
                </div>

                {/* Stats Row */}
                <div className="connection-stats animate-fade-in-up stagger-1">
                    <div className="glass-card connection-stat-card">
                        <span className="connection-stat-value">{sessions.length}</span>
                        <span className="connection-stat-label">Total Sessions</span>
                    </div>
                    <div className="glass-card connection-stat-card">
                        <span className="connection-stat-value" style={{ color: 'var(--accent-amber)' }}>{upcomingCount}</span>
                        <span className="connection-stat-label">Upcoming</span>
                    </div>
                    <div className="glass-card connection-stat-card">
                        <span className="connection-stat-value" style={{ color: 'var(--accent-emerald)' }}>{completedCount}</span>
                        <span className="connection-stat-label">Completed</span>
                    </div>
                    <div className="glass-card connection-stat-card">
                        <span className="connection-stat-value" style={{ color: 'var(--accent-purple)' }}>{counselors.length}</span>
                        <span className="connection-stat-label">Active Counselors</span>
                    </div>
                </div>

                {/* Filter */}
                <div className="filter-bar animate-fade-in-up stagger-2">
                    <div className="filter-tags">
                        {['all', 'upcoming', 'completed'].map((f) => (
                            <button
                                key={f}
                                className={`filter-tag ${filter === f ? 'active' : ''}`}
                                onClick={() => setFilter(f)}
                            >
                                {f.charAt(0).toUpperCase() + f.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sessions Table */}
                <div className="table-wrapper animate-fade-in-up stagger-3">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Counselor</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Topic</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((session) => (
                                <tr key={session.id}>
                                    <td><strong>{session.studentName}</strong></td>
                                    <td>{session.counselorName}</td>
                                    <td>{session.date}</td>
                                    <td>{session.time}</td>
                                    <td>{session.topic}</td>
                                    <td>
                                        <span className={`badge ${session.status === 'completed' ? 'badge-emerald' : 'badge-amber'}`}>
                                            {session.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="action-btns">
                                            {session.status === 'upcoming' && (
                                                <button
                                                    className="btn btn-success btn-sm"
                                                    onClick={() => handleStatusChange(session.id, 'completed')}
                                                >
                                                    Complete
                                                </button>
                                            )}
                                            {session.status === 'completed' && (
                                                <button
                                                    className="btn btn-secondary btn-sm"
                                                    onClick={() => handleStatusChange(session.id, 'upcoming')}
                                                >
                                                    Reopen
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filtered.length === 0 && (
                    <div className="empty-state">
                        <span className="empty-icon">📅</span>
                        <h3>No sessions found</h3>
                        <p>No sessions match the selected filter.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
