import React, { useState, useEffect } from 'react';
import './HeroSlider.css';

const sliderImages = [
  { url: "https://bbpyobjzcphuxugsqkee.supabase.co/storage/v1/object/public/Temple/Pictures/Front%20view.jpeg", title: "", sub: "" },
  { url: "https://bbpyobjzcphuxugsqkee.supabase.co/storage/v1/object/public/Temple/Pictures/vishnu.jpeg", title: "", sub: "" },
  { url: "https://bbpyobjzcphuxugsqkee.supabase.co/storage/v1/object/public/Temple/Pictures/inside.jpeg", title: "", sub: "" },
  { url: "https://bbpyobjzcphuxugsqkee.supabase.co/storage/v1/object/public/Temple/Pictures/Ganapati.jpeg", title: "", sub: "" }
];

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slider-container">
      {sliderImages.map((img, index) => (
        <div 
          key={index} 
          className={`slide ${index === currentIndex ? 'active' : ''}`}
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${img.url})` }}
        >
          <div className="slide-content">
            <h1>{img.title}</h1>
            <p>{img.sub}</p>
          </div>
        </div>
      ))}
      
      {/* Dots for navigation */}
      <div className="slider-dots">
        {sliderImages.map((_, i) => (
          <span key={i} className={i === currentIndex ? 'dot active' : 'dot'} />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;