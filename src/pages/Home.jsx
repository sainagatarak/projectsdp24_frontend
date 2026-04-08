import { Link } from 'react-router-dom';
import CareerCard from '../components/CareerCard';
import { careerPaths, counselors } from '../data';
import './Home.css';

export default function Home() {
    const featuredCareers = careerPaths.slice(0, 3);
    const topCounselors = counselors.slice(0, 3);

    return (
        <div className="page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content animate-fade-in-up">
                        <span className="hero-badge badge badge-purple">🚀 Your Future Starts Here</span>
                        <h1 className="hero-title">
                            Discover Your
                            <span className="text-gradient"> Dream Career</span>
                            <br />With Expert Guidance
                        </h1>
                        <p className="hero-subtitle">
                            Connect with professional counselors, explore career paths tailored to your
                            interests and skills, and take the first step toward a fulfilling career.
                        </p>
                        <div className="hero-actions">
                            <Link to="/careers" className="btn btn-gradient">
                                Explore Careers →
                            </Link>
                            <Link to="/counselors" className="btn btn-secondary">
                                Find a Counselor
                            </Link>
                        </div>
                        <div className="hero-stats">
                            <div className="hero-stat">
                                <span className="hero-stat-value">2,800+</span>
                                <span className="hero-stat-label">Students Guided</span>
                            </div>
                            <div className="hero-stat">
                                <span className="hero-stat-value">1,200+</span>
                                <span className="hero-stat-label">Sessions Completed</span>
                            </div>
                            <div className="hero-stat">
                                <span className="hero-stat-value">98%</span>
                                <span className="hero-stat-label">Satisfaction Rate</span>
                            </div>
                        </div>
                    </div>
                    <div className="hero-visual animate-fade-in-up stagger-3">
                        <div className="hero-orb hero-orb-1"></div>
                        <div className="hero-orb hero-orb-2"></div>
                        <div className="hero-orb hero-orb-3"></div>
                    </div>
                </div>
            </section>

            {/* Featured Careers */}
            <section className="section">
                <div className="container">
                    <h2 className="section-title">
                        Trending <span className="text-gradient">Career Paths</span>
                    </h2>
                    <p className="section-subtitle">
                        Explore the most in-demand career paths and find the one that matches your passion.
                    </p>
                    <div className="grid-3">
                        {featuredCareers.map((career, i) => (
                            <CareerCard key={career.id} career={career} index={i} />
                        ))}
                    </div>
                    <div className="section-cta">
                        <Link to="/careers" className="btn btn-secondary">
                            View All Career Paths →
                        </Link>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section">
                <div className="container">
                    <h2 className="section-title">
                        How <span className="text-gradient">It Works</span>
                    </h2>
                    <p className="section-subtitle">
                        Three simple steps to kickstart your career journey.
                    </p>
                    <div className="grid-3">
                        <div className="step-card glass-card animate-fade-in-up stagger-1">
                            <div className="step-number">01</div>
                            <h3>Explore Paths</h3>
                            <p>Browse curated career paths across technology, healthcare, finance, design, and more.</p>
                        </div>
                        <div className="step-card glass-card animate-fade-in-up stagger-2">
                            <div className="step-number">02</div>
                            <h3>Connect with Counselors</h3>
                            <p>Find and book sessions with experienced counselors who specialize in your area of interest.</p>
                        </div>
                        <div className="step-card glass-card animate-fade-in-up stagger-3">
                            <div className="step-number">03</div>
                            <h3>Build Your Future</h3>
                            <p>Get personalized advice, build your skills, and start making informed career decisions.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Top Counselors */}
            <section className="section">
                <div className="container">
                    <h2 className="section-title">
                        Meet Our <span className="text-gradient">Expert Counselors</span>
                    </h2>
                    <p className="section-subtitle">
                        Learn from industry professionals who have walked the path before you.
                    </p>
                    <div className="grid-3">
                        {topCounselors.map((counselor, i) => (
                            <div key={counselor.id} className={`counselor-preview glass-card animate-fade-in-up stagger-${i + 1}`}>
                                <div className="counselor-preview-header">
                                    <span className="counselor-preview-avatar">{counselor.avatar}</span>
                                    <div>
                                        <h4>{counselor.name}</h4>
                                        <p>{counselor.title}</p>
                                    </div>
                                </div>
                                <div className="counselor-preview-meta">
                                    <span className="badge badge-purple">{counselor.specialization}</span>
                                    <span>⭐ {counselor.rating}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="section-cta">
                        <Link to="/counselors" className="btn btn-secondary">
                            View All Counselors →
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section">
                <div className="container">
                    <div className="cta-banner glass-card">
                        <h2 className="cta-title">Ready to Start Your Journey?</h2>
                        <p className="cta-text">
                            Schedule a free session with one of our expert counselors and take the first step toward your dream career.
                        </p>
                        <Link to="/schedule" className="btn btn-gradient">
                            Schedule Free Session →
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
