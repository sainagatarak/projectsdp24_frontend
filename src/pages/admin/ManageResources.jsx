import { useState } from 'react';
import { resources as initialResources } from '../../data';
import './ManageResources.css';

export default function ManageResources() {
    const [resourceList, setResourceList] = useState(initialResources);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({
        title: '',
        type: 'Article',
        category: 'General',
        author: '',
        readTime: '',
        description: '',
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            setResourceList(resourceList.map((r) =>
                r.id === editingId ? { ...r, ...form } : r
            ));
            setEditingId(null);
        } else {
            const newResource = {
                ...form,
                id: Date.now(),
                date: new Date().toISOString().split('T')[0],
                featured: false,
            };
            setResourceList([newResource, ...resourceList]);
        }
        setForm({ title: '', type: 'Article', category: 'General', author: '', readTime: '', description: '' });
        setShowForm(false);
    };

    const handleEdit = (resource) => {
        setForm({
            title: resource.title,
            type: resource.type,
            category: resource.category,
            author: resource.author,
            readTime: resource.readTime,
            description: resource.description,
        });
        setEditingId(resource.id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        setResourceList(resourceList.filter((r) => r.id !== id));
    };

    return (
        <div className="page">
            <div className="container">
                <div className="flex-between page-header animate-fade-in-up">
                    <div>
                        <h1 className="section-title">
                            Manage <span className="text-gradient">Resources</span>
                        </h1>
                        <p className="section-subtitle" style={{ marginBottom: 0 }}>
                            Add, edit, and manage career resources for students.
                        </p>
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={() => {
                            setShowForm(!showForm);
                            setEditingId(null);
                            setForm({ title: '', type: 'Article', category: 'General', author: '', readTime: '', description: '' });
                        }}
                    >
                        {showForm ? 'Cancel' : '+ Add Resource'}
                    </button>
                </div>

                {showForm && (
                    <form className="resource-form glass-card animate-fade-in-up" onSubmit={handleSubmit}>
                        <h3 className="form-title">{editingId ? 'Edit Resource' : 'Add New Resource'}</h3>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Title</label>
                                <input type="text" name="title" className="form-input" placeholder="Resource title" value={form.title} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Author</label>
                                <input type="text" name="author" className="form-input" placeholder="Author name" value={form.author} onChange={handleChange} required />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Type</label>
                                <select name="type" className="form-select" value={form.type} onChange={handleChange}>
                                    <option value="Article">Article</option>
                                    <option value="Guide">Guide</option>
                                    <option value="Video">Video</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Category</label>
                                <select name="category" className="form-select" value={form.category} onChange={handleChange}>
                                    <option value="General">General</option>
                                    <option value="Technology">Technology</option>
                                    <option value="Healthcare">Healthcare</option>
                                    <option value="Finance">Finance</option>
                                    <option value="Design">Design</option>
                                    <option value="Education">Education</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Read Time</label>
                                <input type="text" name="readTime" className="form-input" placeholder="e.g. 10 min" value={form.readTime} onChange={handleChange} required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Description</label>
                            <textarea name="description" className="form-textarea" placeholder="Brief description" value={form.description} onChange={handleChange} required />
                        </div>
                        <button type="submit" className="btn btn-primary">
                            {editingId ? 'Save Changes' : 'Add Resource'}
                        </button>
                    </form>
                )}

                <div className="table-wrapper animate-fade-in-up stagger-2">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Type</th>
                                <th>Category</th>
                                <th>Author</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {resourceList.map((resource) => (
                                <tr key={resource.id}>
                                    <td><strong>{resource.title}</strong></td>
                                    <td><span className="badge badge-amber">{resource.type}</span></td>
                                    <td><span className="badge">{resource.category}</span></td>
                                    <td>{resource.author}</td>
                                    <td>{resource.date}</td>
                                    <td>
                                        <div className="action-btns">
                                            <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(resource)}>Edit</button>
                                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(resource.id)}>Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
