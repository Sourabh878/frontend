import React, { useState, useEffect } from 'react';
import DevoteeNavbar from '../components/Navbar/DevoteeNavbar';
import AnnouncementTicker from './AnnouncementTicker';
import HeroSlider from './HeroSlider';
import EventsGrid from './EventsGrid';
import Footer from './Footer';
import './Home.css';
import { getToken } from '../utils/auth';

const Home = ({Navbars}) => {
  const [events, setEvents] = useState([]);
  const [announcement, setAnnouncement] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Your Backend API Base URL

  const API = import.meta.env.VITE_API_BASE_URL;

  const API_BASE_URL = `${API}/api`;
  console.log("API Base URL:", API_BASE_URL);

  useEffect(() => {
  const fetchHomeData = async () => {
    try {
      setLoading(true);
      const token=getToken();
      if(!token)
      {
        console.log("No token found");
      }

      // 1. Fetch Announcement
      const annResponse = await fetch(`${API_BASE_URL}/announcements`,
        {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // 2. Pass the Authorization header
          'Authorization': `Bearer ${token}` 
        }
      }
      );
      if (annResponse.ok) {
        const annData = await annResponse.json();
        // Handle both Array or Single Object responses
        // const content = Array.isArray(annData) ? annData[0]?.content : annData.content;
        setAnnouncement(annData);
      }

      // 2. Fetch Upcoming Events
      const eventResponse = await fetch(`${API_BASE_URL}/news/upcoming`,
        {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // 2. Pass the Authorization header
          'Authorization': `Bearer ${token}` 
        }
      }
      );
      if (eventResponse.ok) {
        const eventData = await eventResponse.json();
        setEvents(eventData);
      } else {
        throw new Error("Failed to fetch events");
      }

    } catch (err) {

      setError("Unable to load divine updates. Please try again later");
    } finally {
      setLoading(false);
    }
  };

  fetchHomeData();
}, []); // Empty array is correct for "on mount" fetching

  return (
    <div className="home-container">
      {/* 1. Navigation */}
      <Navbars />

      {/* 2. Important Announcements (Dynamic from Server) */}
      <AnnouncementTicker message={announcement} />

      {/* 3. Visual Image Slider (Auto-sliding) */}
      <HeroSlider />

      {/* 4. Main Content Area */}
      <main className="main-content">
        {loading ? (
          <div className="status-message">
            <div className="spinner"></div>
            <p>Loading Divine Grace...</p>
          </div>
        ) : error ? (
          <div className="status-message error">{error}</div>
        ) : (
          <EventsGrid events={events} />
        )}
      </main>

      {/* 6. Footer Placeholder */}
      <Footer />
    </div>
  );
};

export default Home;