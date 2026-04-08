import { Link } from 'react-router-dom';
import './CounselorCard.css';

export default function CounselorCard({ counselor, index }) {
    return (
        <div className={`counselor-card glass-card animate-fade-in-up stagger-${(index % 6) + 1}`}>
            <div className="counselor-header">
                <div className="counselor-avatar">{counselor.avatar}</div>
                <div>
                    <h3 className="counselor-name">{counselor.name}</h3>
                    <p className="counselor-title">{counselor.title}</p>
                </div>
            </div>

            <p className="counselor-bio">{counselor.bio}</p>

            <div className="counselor-stats">
                <div className="counselor-stat">
                    <span className="stat-value">⭐ {counselor.rating}</span>
                    <span className="stat-label">Rating</span>
                </div>
                <div className="counselor-stat">
                    <span className="stat-value">{counselor.sessions}</span>
                    <span className="stat-label">Sessions</span>
                </div>
            </div>

            <div className="counselor-tags">
                <span className="badge badge-purple">{counselor.specialization}</span>
                {counselor.availability.map((day) => (
                    <span className="badge badge-emerald" key={day}>{day}</span>
                ))}
            </div>

            <Link to={`/schedule?counselor=${counselor.id}`} className="btn btn-primary btn-sm counselor-book-btn">
                Book Session
            </Link>
        </div>
    );
}
