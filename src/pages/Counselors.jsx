import { useState, useEffect } from 'react';
import CounselorCard from '../components/CounselorCard';
import { api } from '../services/api';
import './Counselors.css';

export default function Counselors() {
    const [counselors, setCounselors] = useState([]);
    const [specialization, setSpecialization] = useState('All');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCounselors = async () => {
            try {
                const data = await api.getCounselors();
                // Map backend Counselor entity to what CounselorCard expects
                const mappedData = data.map(c => ({
                    id: c.id,
                    name: c.user.name,
                    specialization: c.specialization,
                    bio: c.bio,
                    experience: `${c.experienceYears} years`,
                    avatar: '👤'
                }));
                setCounselors(mappedData);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchCounselors();
    }, []);

    const specializations = ['All', ...new Set(counselors.map((c) => c.specialization))];

    const filtered =
        specialization === 'All'
            ? counselors
            : counselors.filter((c) => c.specialization === specialization);

    return (
        <div className="page">
            <div className="container">
                <div className="page-header animate-fade-in-up">
                    <h1 className="section-title">
                        Our <span className="text-gradient">Expert Counselors</span>
                    </h1>
                    <p className="section-subtitle">
                        Connect with experienced professionals who can guide your career journey.
                    </p>
                </div>

                <div className="filter-bar animate-fade-in-up stagger-1">
                    <div className="filter-tags">
                        {specializations.map((spec) => (
                            <button
                                key={spec}
                                className={`filter-tag ${specialization === spec ? 'active' : ''}`}
                                onClick={() => setSpecialization(spec)}
                            >
                                {spec}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid-3">
                    {filtered.map((counselor, i) => (
                        <CounselorCard key={counselor.id} counselor={counselor} index={i} />
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="empty-state">
                        <span className="empty-icon">👤</span>
                        <h3>No counselors found</h3>
                        <p>Try selecting a different specialization.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
