import './StatCard.css';

export default function StatCard({ icon, value, label, trend, color = 'blue' }) {
    return (
        <div className={`stat-card glass-card stat-card--${color}`}>
            <div className="stat-card-icon">{icon}</div>
            <div className="stat-card-content">
                <span className="stat-card-value">{value}</span>
                <span className="stat-card-label">{label}</span>
            </div>
            {trend && (
                <span className={`stat-card-trend ${trend.startsWith('+') ? 'positive' : 'negative'}`}>
                    {trend}
                </span>
            )}
        </div>
    );
}
