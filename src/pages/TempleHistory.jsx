import React from 'react';
import './TempleHistory.css';
import DevoteeNavbar from '../components/Navbar/DevoteeNavbar';
import Footer from './Footer';

// Sample Data - Replace with your actual assets
const historicalPhotos = [
  { url: 'https://bbpyobjzcphuxugsqkee.supabase.co/storage/v1/object/public/Temple/Pictures/Front%20view.jpeg', caption: 'The Original Sanctum (circa 1920)' },
  { url: 'https://bbpyobjzcphuxugsqkee.supabase.co/storage/v1/object/public/Temple/Pictures/vishnu%20no%20a.jpeg', caption: 'Temple Restoration in 1955' },
  { url: 'https://bbpyobjzcphuxugsqkee.supabase.co/storage/v1/object/public/Temple/Pictures/inside.jpeg', caption: 'The Grand Entrance Construction' },
  { url:  'https://bbpyobjzcphuxugsqkee.supabase.co/storage/v1/object/public/Temple/Pictures/vishnu.jpeg', caption: 'Shree Mahavishnu Idol'}
];

const templeVideos = [
  { id: 'hPBUvHxCPwA', title: 'Temple Documentary' },
  { id: 'WrLMIc2W2MI', title: 'Annual Festival Documentary' },
  { id: 'hLJ6lPghmMM', title: 'Cultural Events at the Temple' },

];




const TempleHistory = () => {
  return (
    <div className="history-page">
      <DevoteeNavbar />
      
      {/* Hero Section */}
      <section className="history-hero">
        <div className="hero-overlay">
          <h1>Sacred Legacy</h1>
          <p>Tracing the divine footprints of Shree Mahavishnu Temple through the ages.</p>
        </div>
      </section>

      <div className="history-content-container">
        
        {/* About/Description Section */}
        <section className="history-text-block">
          <h2>Our Origins</h2>
          <div className="divider"><span></span>🛕<span></span></div>
          <p>
           The Mahavishnu Temple in Sirsi (Rayarapete) is a serene, historic Hindu temple dedicated to Lord Vishnu, located near the Marikamba Temple and Mahaganapathi temple. Known for its calm atmosphere, it is easily accessible within the city, providing a peaceful spiritual space, often visited alongside other prominent temples in the area. 
          </p>
          <p>
            Over the decades, the temple has grown from a small stone structure into the 
            architectural marvel it is today, serving as the heart of our spiritual community 
            and a preserver of Vedic traditions.
          </p>
        </section>

        {/* Old Photos Gallery */}
        <section className="archives-section">
          <h2>Historical Archives</h2>
          <div className="photo-grid">
            {historicalPhotos.map((photo, index) => (
              <div key={index} className="archive-card">
                <div className="photo-frame">
                  <img src={photo.url} alt="History" />
                </div>
                <p>{photo.caption}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Video Gallery */}
        <section className="video-section">
          <h2>Divine Visuals</h2>
          <div className="video-grid">
            {templeVideos.map((video) => (
              <div key={video.id} className="video-card">
                <div className="video-wrapper">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <h4>{video.title}</h4>
              </div>
            ))}
          </div>
        </section>

      </div>

      <Footer />
    </div>
  );
};

export default TempleHistory;