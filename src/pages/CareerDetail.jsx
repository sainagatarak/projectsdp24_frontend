import { useParams, Link } from 'react-router-dom';
import { careerPaths, resources, counselors } from '../data';
import './CareerDetail.css';

export default function CareerDetail() {
    const { id } = useParams();
    const career = careerPaths.find((c) => c.id === parseInt(id));

    if (!career) {
        return (
            <div className="page">
                <div className="container">
                    <div className="empty-state">
                        <span className="empty-icon">❓</span>
                        <h3>Career not found</h3>
                        <Link to="/careers" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                            Back to Careers
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const relatedResources = resources.filter(
        (r) => r.category === career.category || r.category === 'General'
    ).slice(0, 3);

    const relatedCounselors = counselors.filter(
        (c) => c.specialization === career.category
    );

    return (
        <div className="page">
            <div className="container">
                {/* Breadcrumb */}
                <div className="breadcrumb animate-fade-in">
                    <Link to="/careers">← Back to Careers</Link>
                </div>

                {/* Hero */}
                <div className="career-detail-hero animate-fade-in-up">
                    <div className="career-detail-icon" style={{ background: career.gradient }}>
                        <span>{career.icon}</span>
                    </div>
                    <div className="career-detail-info">
                        <div className="career-detail-badges">
                            <span className="badge">{career.category}</span>
                            <span className="badge badge-emerald">{career.growth}</span>
                        </div>
                        <h1 className="career-detail-title">{career.title}</h1>
                        <p className="career-detail-desc">{career.description}</p>
                    </div>
                </div>

                {/* Details Grid */}
                <div className="career-detail-grid">
                    {/* Left Column */}
                    <div className="career-detail-main">
                        {/* Skills */}
                        <div className="detail-section glass-card animate-fade-in-up stagger-1">
                            <h2 className="detail-section-title">🎯 Required Skills</h2>
                            <div className="skill-tags">
                                {career.skills.map((skill) => (
                                    <span key={skill} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>

                        {/* Related Resources */}
                        <div className="detail-section glass-card animate-fade-in-up stagger-2">
                            <h2 className="detail-section-title">📚 Related Resources</h2>
                            <div className="resource-list">
                                {relatedResources.map((resource) => (
                                    <div key={resource.id} className="resource-item">
                                        <div className="resource-item-meta">
                                            <span className="badge badge-amber">{resource.type}</span>
                                            <span className="resource-read-time">{resource.readTime}</span>
                                        </div>
                                        <h4>{resource.title}</h4>
                                        <p>{resource.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Sidebar */}
                    <div className="career-detail-sidebar">
                        {/* Key Info */}
                        <div className="glass-card sidebar-card animate-fade-in-up stagger-1">
                            <h3 className="sidebar-title">Key Information</h3>
                            <div className="sidebar-items">
                                <div className="sidebar-item">
                                    <span className="sidebar-item-label">💰 Salary Range</span>
                                    <span className="sidebar-item-value">{career.salaryRange}</span>
                                </div>
                                <div className="sidebar-item">
                                    <span className="sidebar-item-label">📈 Job Growth</span>
                                    <span className="sidebar-item-value">{career.growth}</span>
                                </div>
                                <div className="sidebar-item">
                                    <span className="sidebar-item-label">🎓 Education</span>
                                    <span className="sidebar-item-value">{career.education}</span>
                                </div>
                            </div>
                        </div>

                        {/* Top Companies */}
                        <div className="glass-card sidebar-card animate-fade-in-up stagger-2">
                            <h3 className="sidebar-title">Top Companies</h3>
                            <div className="company-list">
                                {career.topCompanies.map((company) => (
                                    <span key={company} className="company-tag">{company}</span>
                                ))}
                            </div>
                        </div>

                        {/* Related Counselors */}
                        <div className="glass-card sidebar-card animate-fade-in-up stagger-3">
                            <h3 className="sidebar-title">Expert Counselors</h3>
                            {relatedCounselors.map((c) => (
                                <div key={c.id} className="sidebar-counselor">
                                    <span className="sidebar-counselor-avatar">{c.avatar}</span>
                                    <div>
                                        <p className="sidebar-counselor-name">{c.name}</p>
                                        <p className="sidebar-counselor-title">{c.title}</p>
                                    </div>
                                </div>
                            ))}
                            <Link to="/counselors" className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: 'var(--space-4)' }}>
                                View All Counselors
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
