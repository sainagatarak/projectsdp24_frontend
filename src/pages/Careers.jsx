import { useState } from 'react';
import CareerCard from '../components/CareerCard';
import { careerPaths } from '../data';
import './Careers.css';

export default function Careers() {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    const categories = ['All', ...new Set(careerPaths.map((c) => c.category))];

    const filtered = careerPaths.filter((career) => {
        const matchesSearch =
            career.title.toLowerCase().includes(search.toLowerCase()) ||
            career.shortDesc.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === 'All' || career.category === category;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="page">
            <div className="container">
                <div className="page-header animate-fade-in-up">
                    <h1 className="section-title">
                        Explore <span className="text-gradient">Career Paths</span>
                    </h1>
                    <p className="section-subtitle">
                        Discover career paths that align with your interests, skills, and goals.
                    </p>
                </div>

                <div className="filter-bar animate-fade-in-up stagger-1">
                    <div className="search-wrapper">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Search careers..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="filter-tags">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`filter-tag ${category === cat ? 'active' : ''}`}
                                onClick={() => setCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid-3">
                    {filtered.map((career, i) => (
                        <CareerCard key={career.id} career={career} index={i} />
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="empty-state">
                        <span className="empty-icon">🔍</span>
                        <h3>No careers found</h3>
                        <p>Try adjusting your search or filter criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
