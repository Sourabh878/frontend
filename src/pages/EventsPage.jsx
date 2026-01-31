import React, { useState, useEffect } from 'react';
import './EventsPage.css';
import DevoteeNavbar from '../components/Navbar/DevoteeNavbar';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import Footer from './Footer';
import { getToken } from '../utils/auth';

const EventsPage = () => {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const API = import.meta.env.VITE_API_BASE_URL;

  // API Endpoint (Adjust based on your backend)
  const API_URL = `${API}/api/news/upcoming`;
    
   const navigate = useNavigate(); 
  const handleViewDetails = (imageUrl) => {
    
    if (!imageUrl) {
      alert("No invitation image available for this event.");
      return;
    }
    navigate('/invitation', { state: { imageUrl: imageUrl } });
  };
  
  useEffect(() => {
     const token=getToken();
    const fetchNews = async () => {
      try {
        const response = await fetch(API_URL,
          {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // 2. Pass the Authorization header
          'Authorization': `Bearer ${token}` 
        }
      }
        );
        const data = await response.json();
        setNewsItems(data);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <><DevoteeNavbar />
    <div className="events-page">
          <header className="events-header">
              <h1>Temple News & Events</h1>
              <div className="divider"><span></span>🛕<span></span></div>
              <p>Stay updated with the latest happenings and sacred celebrations at Shree Mahavishnu Temple.</p>
          </header>

          {loading ? (
              <div className="loader-container">
                  <div className="temple-loader"></div>
              </div>
          ) : (
              <div className="events-container">
                  {newsItems.map((item) => (
                      <article key={item.news_id} className="news-card">
                          <div className="card-image-wrapper">
                              {/* Image uploaded by admin */}
                              <img
                                  src={item.image_url || 'https://via.placeholder.com/400x250?text=Temple+Event'}
                                  alt={item.title} />
                              <div className="date-badge">
                                  <span className="day">{new Date(item.event_date).getDate()}</span>
                                  <span className="month">{new Date(item.event_date).toLocaleString('default', { month: 'short' })}</span>
                              </div>
                          </div>

                          <div className="card-content">
                              <span className="category-tag">{item.category || 'General'}</span>
                              <h2>{item.title}</h2>
                              <p>{item.description}</p>
                              <div className="card-footer">
                                  <span className="time">⏰ {item.time || 'All Day'}</span>
                                  <button className="view-btn" onClick={()=>handleViewDetails(item.image_url)}>View Details</button>
                              </div>
                          </div>
                      </article>
                  ))}
              </div>
          )}
      </div>
      <Footer />
      </>
  );
};

export default EventsPage;