import { useState } from 'react';
import { resources } from '../data';
import './Resources.css';

export default function Resources() {
    const [category, setCategory] = useState('All');
    const [type, setType] = useState('All');

    const categories = ['All', ...new Set(resources.map((r) => r.category))];
    const types = ['All', ...new Set(resources.map((r) => r.type))];

    const filtered = resources.filter((r) => {
        const matchesCat = category === 'All' || r.category === category;
        const matchesType = type === 'All' || r.type === type;
        return matchesCat && matchesType;
    });

    const featuredResources = resources.filter((r) => r.featured);

    return (
        <div className="page">
            <div className="container">
                <div className="page-header animate-fade-in-up">
                    <h1 className="section-title">
                        Career <span className="text-gradient">Resources</span>
                    </h1>
                    <p className="section-subtitle">
                        Articles, guides, and videos to help you navigate your career journey.
                    </p>
                </div>

                {/* Featured */}
                <div className="section">
                    <h2 className="resource-section-title">⭐ Featured</h2>
                    <div className="grid-3">
                        {featuredResources.map((resource, i) => (
                            <div key={resource.id} className={`resource-card glass-card animate-fade-in-up stagger-${i + 1}`}>
                                <div className="resource-card-header">
                                    <span className="badge badge-amber">{resource.type}</span>
                                    <span className="resource-card-time">{resource.readTime}</span>
                                </div>
                                <h3 className="resource-card-title">{resource.title}</h3>
                                <p className="resource-card-desc">{resource.description}</p>
                                <div className="resource-card-footer">
                                    <span className="resource-card-author">By {resource.author}</span>
                                    <span className="badge">{resource.category}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* All Resources */}
                <div className="section">
                    <h2 className="resource-section-title">📚 All Resources</h2>

                    <div className="filter-bar animate-fade-in-up">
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
                        <div className="filter-tags">
                            {types.map((t) => (
                                <button
                                    key={t}
                                    className={`filter-tag ${type === t ? 'active' : ''}`}
                                    onClick={() => setType(t)}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="resource-list-grid">
                        {filtered.map((resource, i) => (
                            <div key={resource.id} className={`resource-list-item glass-card animate-fade-in-up stagger-${(i % 6) + 1}`}>
                                <div className="resource-list-content">
                                    <div className="resource-card-header">
                                        <span className="badge badge-amber">{resource.type}</span>
                                        <span className="badge">{resource.category}</span>
                                        <span className="resource-card-time">{resource.readTime}</span>
                                    </div>
                                    <h3 className="resource-card-title">{resource.title}</h3>
                                    <p className="resource-card-desc">{resource.description}</p>
                                    <span className="resource-card-author">By {resource.author} • {resource.date}</span>
                                </div>
                                <button className="btn btn-secondary btn-sm">Read →</button>
                            </div>
                        ))}
                    </div>

                    {filtered.length === 0 && (
                        <div className="empty-state">
                            <span className="empty-icon">📖</span>
                            <h3>No resources found</h3>
                            <p>Try adjusting your filters.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
