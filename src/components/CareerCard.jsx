import { Link } from 'react-router-dom';
import './CareerCard.css';

export default function CareerCard({ career, index }) {
    return (
        <Link
            to={`/careers/${career.id}`}
            className={`career-card glass-card animate-fade-in-up stagger-${(index % 6) + 1}`}
        >
            <div className="career-card-icon" style={{ background: career.gradient }}>
                <span>{career.icon}</span>
            </div>
            <h3 className="career-card-title">{career.title}</h3>
            <p className="career-card-desc">{career.shortDesc}</p>
            <div className="career-card-meta">
                <span className="badge">{career.category}</span>
                <span className="career-card-growth">{career.growth}</span>
            </div>
        </Link>
    );
}
