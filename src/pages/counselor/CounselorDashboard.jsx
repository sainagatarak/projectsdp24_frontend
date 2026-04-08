import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import '../../pages/admin/Dashboard.css';

export default function CounselorDashboard() {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                if (user?.id) {
                    const data = await api.getAppointmentsForCounselorUser(user.id);
                    setAppointments(data);
                }
            } catch (error) {
                console.error("Failed to fetch counselor appointments:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAppointments();
    }, [user]);

    const handleAccept = async (id) => {
        try {
            await api.acceptAppointment(id);
            setAppointments(appointments.map(a => 
                a.id === id ? { ...a, status: 'ACCEPTED' } : a
            ));
        } catch (error) {
            console.error("Error accepting appointment:", error);
        }
    };

    const pendingRequests = appointments.filter(a => a.status === 'PENDING');
    const activeTimetable = appointments.filter(a => ['ACCEPTED', 'CONFIRMED'].includes(a.status));

    if (loading) return <div className="page container"><p>Loading timetable...</p></div>;

    return (
        <div className="page">
            <div className="container">
                <div className="page-header animate-fade-in-up">
                    <h1 className="section-title">
                        Counselor <span className="text-gradient">Dashboard</span>
                    </h1>
                    <p className="section-subtitle">
                        Manage your incoming session requests and view your confirmed class timetable.
                    </p>
                </div>

                {/* Incoming Requests */}
                <div className="section animate-fade-in-up stagger-1" style={{ marginBottom: "2rem" }}>
                    <h3 className="dashboard-card-title" style={{ color: "var(--accent-amber)" }}>⏳ Incoming Requests</h3>
                    <div className="table-wrapper">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Topic</th>
                                    <th>Date</th>
                                    <th>Time</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendingRequests.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: "center", color: "var(--text-muted)" }}>No new requests pending.</td>
                                    </tr>
                                ) : (
                                    pendingRequests.map(req => (
                                        <tr key={req.id}>
                                            <td>{req.user?.name || 'Unknown Student'}</td>
                                            <td>{req.topic}</td>
                                            <td>{req.appointmentDate}</td>
                                            <td>{req.appointmentTime}</td>
                                            <td>
                                                <button onClick={() => handleAccept(req.id)} className="btn btn-sm btn-gradient" style={{ background: 'var(--accent-emerald)' }}>
                                                    Accept
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Class Timetable */}
                <div className="section animate-fade-in-up stagger-2">
                    <h3 className="dashboard-card-title">📅 My Timetable (Active Classes)</h3>
                    <div className="table-wrapper">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Topic</th>
                                    <th>Date & Time</th>
                                    <th>Status</th>
                                    <th>Meeting Link</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activeTimetable.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: "center", color: "var(--text-muted)" }}>Your timetable is clear.</td>
                                    </tr>
                                ) : (
                                    activeTimetable.map(session => (
                                        <tr key={session.id}>
                                            <td>{session.user?.name || 'Unknown Student'}</td>
                                            <td>{session.topic}</td>
                                            <td>{session.appointmentDate} at {session.appointmentTime}</td>
                                            <td>
                                                <span className={`badge ${session.status === 'CONFIRMED' ? 'badge-emerald' : 'badge-amber'}`}>
                                                    {session.status}
                                                </span>
                                            </td>
                                            <td>
                                                {session.status === 'CONFIRMED' && session.meetingLink ? (
                                                    <a href={session.meetingLink.startsWith('http') ? session.meetingLink : `https://${session.meetingLink}`} target="_blank" rel="noreferrer" className="auth-link">
                                                        Join Class
                                                    </a>
                                                ) : (
                                                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Awaiting Admin Mediation</span>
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
