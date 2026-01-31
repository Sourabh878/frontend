import React, { useState, useEffect } from 'react';
import { FaTrash, FaPaperPlane, FaLink, FaAlignLeft, FaGraduationCap } from 'react-icons/fa';
import { getToken } from '../utils/auth';
import './AdminScholarship.css';
import AdminNavbar from '../components/Navbar/AdminNavbar';
import Footer from '../pages/Footer';

const AdminScholarship = () => {
    const [scholarships, setScholarships] = useState([]);
    const [formData, setFormData] = useState({ description: '', link: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchScholarships();
    }, []);

    const fetchScholarships = async () => {
        const API = import.meta.env.VITE_API_BASE_URL;

        const res = await fetch(`${API}/api/scholarships`);
        const data = await res.json();
        setScholarships(data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const API = import.meta.env.VITE_API_BASE_URL;
            const res = await fetch(`${API}/api/scholarships`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${getToken()}`,
                    'role':'ADMIN'
                },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                setFormData({ description: '', link: '' });
                fetchScholarships();
                alert("Scholarship posted successfully!");
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this scholarship entry?")) {
            const API = import.meta.env.VITE_API_BASE_URL;
            await fetch(`${API}/api/scholarships/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${getToken()}`,'role':'ADMIN' }
            });
            fetchScholarships();
        }
    };

    return (
        <div className="admin-scholarship-page">
            <AdminNavbar />
            <header className="admin-page-header">
                <h2><FaGraduationCap /> Scholarship Management</h2>
                <p>Update the educational program details and application links.</p>
            </header>

            <div className="admin-scholarship-grid">
                {/* Left: Upload Form */}
                <section className="upload-section">
                    <form onSubmit={handleSubmit} className="scholarship-form">
                        <h3>Post New Scholarship</h3>
                        <div className="input-group">
                            <label><FaAlignLeft /> Description & Eligibility</label>
                            <textarea 
                                required
                                value={formData.description}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                placeholder="Detail the scholarship criteria, dates, and requirements..."
                            />
                        </div>
                        <div className="input-group">
                            <label><FaLink /> Google Form Link</label>
                            <input 
                                type="url" 
                                required
                                value={formData.link}
                                onChange={(e) => setFormData({...formData, link: e.target.value})}
                                placeholder="https://forms.gle/..."
                            />
                        </div>
                        <button type="submit" disabled={loading} className="submit-btn">
                            {loading ? "Processing..." : <><FaPaperPlane /> Publish Scholarship</>}
                        </button>
                    </form>
                </section>

                {/* Right: Existing Entries */}
                <section className="status-section">
                    <h3>Active Entries</h3>
                    {scholarships.length === 0 ? (
                        <p className="no-data">No active scholarships found.</p>
                    ) : (
                        scholarships.map(s => (
                            <div key={s.s_id} className="scholarship-admin-card">
                                <div className="card-info">
                                    <p className="truncated-desc">{s.description.substring(0, 100)}...</p>
                                    <a href={s.link} target="_blank" rel="noreferrer" className="link-text">View Form</a>
                                </div>
                                <button onClick={() => handleDelete(s.s_id)} className="delete-btn" title="Delete">
                                    <FaTrash />
                                </button>
                            </div>
                        ))
                    )}
                </section>
            </div>
            <Footer />
        </div>
    );
};

export default AdminScholarship;