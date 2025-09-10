import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProfileCard from './components/ProfileCard';
import { Link, useLocation } from 'react-router-dom';
import './Dashboard.css';

function AddDelete() {
    const [profiles, setProfiles] = useState([]);
    const [user, setUser] = useState(null);
    const location = useLocation();

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        setUser(userData);

        axios.get('http://localhost:3000/api/products')
            .then(res => setProfiles(res.data))
            .catch((err) => console.log(err));
    }, []);

    const handleDelete = (id) => {
        axios.delete(`http://localhost:3000/api/products/data/${id}`)
            .then(() => setProfiles(prev => prev.filter(p => p._id !== id)))
            .catch(() => alert('Failed to delete profile.'));
    };

    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <div className="sidebar">
                <div>
                    <h2>Dashboard</h2>
                    <div className="user-info" style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid #374151' }}>
                        <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.8 }}>Welcome back,</p>
                        <p style={{ margin: 0, fontWeight: '600' }}>{user?.name || 'Admin'}</p>
                        <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>{user?.role || 'Administrator'}</span>
                    </div>

                    <nav className="sidebar">
                        <div className="dashboard-header" style={{ marginBottom: '2rem' }}>
                            <h1>Manage Posts</h1>
                            <p>Create, edit, and delete blog posts</p>
                        </div>
                        <div className="main-section" style={{ marginTop: '2rem' }}>
                            {/* Add Post Button */}
                            <div style={{ marginBottom: '1rem' }}>
                                <Link
                                    className="btn btn-success"
                                    to="/addblog"
                                    style={{
                                        padding: '0.75rem 1.5rem',
                                        backgroundColor: '#10b981',
                                        color: 'white',
                                        textDecoration: 'none',
                                        borderRadius: '0.5rem',
                                        fontWeight: '500',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}
                                >
                                    <span>➕</span>
                                    Add New Post
                                </Link>
                            </div>

                            {/* Order Button */}
                            <div>
                                <Link
                                    className="btn btn-primary"
                                    to="/order"
                                    style={{
                                        padding: '0.75rem 1.5rem',
                                        backgroundColor: '#6366f1',
                                        color: 'white',
                                        textDecoration: 'none',
                                        borderRadius: '0.5rem',
                                        fontWeight: '500',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}
                                >
                                    <span>🛒</span>
                                    Manage Orders
                                </Link>
                            </div>
                        </div>
                    </nav>
                </div>

                <div>
                    <Link
                        to="/"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.75rem 1rem',
                            borderRadius: '0.5rem',
                            textDecoration: 'none',
                            color: '#e5e7eb',
                            backgroundColor: 'transparent',
                            transition: 'all 0.2s ease',
                        }}
                    >
                        <span style={{ fontSize: '1.2rem' }}>🏠</span>
                        <span>Back to Home</span>
                    </Link>
                </div>
            </div>

            {/* Content */}
            <div className="dashboard-content">
                <div className="posts-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {profiles.map(profile => (
                        <div
                            key={profile._id}
                            className="post-card"
                            style={{
                                backgroundColor: 'white',
                                borderRadius: '1rem',
                                padding: '1.5rem',
                                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                            }}
                        >
                            <ProfileCard data={profile} />
                            <div style={{
                                display: 'flex',
                                gap: '0.75rem',
                                marginTop: '1rem',
                                justifyContent: 'space-between'
                            }}>
                                <button
                                    onClick={() => handleDelete(profile._id)}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        backgroundColor: '#ef4444',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '0.375rem',
                                        cursor: 'pointer',
                                        fontSize: '0.875rem',
                                        fontWeight: '500',
                                        flex: 1
                                    }}
                                >
                                    🗑️ Delete
                                </button>
                                <Link
                                    to={`/edit/${profile._id}`}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        backgroundColor: '#3b82f6',
                                        color: 'white',
                                        textDecoration: 'none',
                                        borderRadius: '0.375rem',
                                        fontSize: '0.875rem',
                                        fontWeight: '500',
                                        textAlign: 'center',
                                        flex: 1
                                    }}
                                >
                                    ✏️ Edit
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default AddDelete;
