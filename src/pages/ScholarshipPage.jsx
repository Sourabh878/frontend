import React, { useState, useEffect } from 'react';
import { FaGraduationCap, FaExternalLinkAlt, FaInfoCircle } from 'react-icons/fa';
import DevoteeNavbar from '../components/Navbar/DevoteeNavbar';
import Footer from './Footer';
import './ScholarshipPage.css';

const ScholarshipPage = () => {
    const [scholarships, setScholarships] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchScholarshipData = async () => {
            try {
                const API = import.meta.env.VITE_API_BASE_URL;
                const response = await fetch(`${API}/api/scholarships`);
                const data = await response.json();
                setScholarships(data);
            } catch (error) {
                console.error("Error fetching scholarships:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchScholarshipData();
    }, []);

    return (
        <div className="scholarship-page-wrapper">
            <DevoteeNavbar />
            
            <header className="scholarship-header">
                <FaGraduationCap className="header-icon" />
                <h1>GSB WELFARE LEAGUE</h1>
                <p>Temple Educational Scholarship Program for Meritorious Students</p>
            </header>

            <main className="scholarship-container">
                {loading ? (
                    <div className="simple-loader">Fetching scholarship details...</div>
                ) : scholarships.length > 0 ? (
                    scholarships.map((s) => (
                        <div key={s.s_id} className="scholarship-card">
                            <div className="card-top">
                    
                                <div className="desc-content">
                                    {/* Preserves formatting from the database (line breaks, etc.) */}
                                    <p>{s.description}</p>
                                </div>
                            </div>
                            
                            <div className="card-action">
                                <a 
                                    href={s.link} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="apply-btn"
                                >
                                    Apply via Google Form <FaExternalLinkAlt />
                                </a>
                                <p className="disclaimer">
                                    * Please ensure you are logged into your Google account to fill the form.
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="no-data">
                        <p>No active scholarship programs at the moment. Please check back later.</p>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default ScholarshipPage;