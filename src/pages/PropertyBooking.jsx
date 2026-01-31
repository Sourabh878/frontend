import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { FaUsers, FaRupeeSign, FaInfoCircle } from 'react-icons/fa';
import DevoteeNavbar from '../components/Navbar/DevoteeNavbar';
import Footer from './Footer';
import { getToken } from '../utils/auth';

// Swiper Styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './PropertyBooking.css';

const API = import.meta.env.VITE_API_BASE_URL;
const API_BASE = `${API}/api`;

const PropertyBooking = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const token = getToken();
        const res = await fetch(`${API_BASE}/properties/active`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await res.json();
        setProperties(data);
      } catch (err) {
        console.error("Error fetching properties:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  },[]);

  const handleSelectProperty = (property) => {
    // Navigate to details page passing the property data in state
    navigate(`/property/${property.property_id}`, { state: { property } });
  };

  return (
    <div className="property-booking-page">
      <DevoteeNavbar />
      
      <header className="booking-hero">
        <h1>Temple Premises Booking</h1>
        <p>Book sacred spaces for your auspicious occasions and community gatherings.</p>
      </header>

      <div className="properties-container">
        {loading ? (
          <div className="loader">Loading Sacred Spaces...</div>
        ) : (
          <div className="property-grid">
            {properties.map((prop) => (
              /* Navigation handled once on the main container */
              <div 
                key={prop.property_id} 
                className="property-card" 
                onClick={() => handleSelectProperty(prop)}
              >
                <div className="property-slider-wrapper">
                  <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    pagination={{ clickable: false }}
                    autoplay={{ delay: 3000 }}
                    className="property-swiper"
                    /* Stop swiper clicks from triggering the card navigation */
                    onClick={(e) => e.stopPropagation()} 
                  >
                    {[prop.img1, prop.img2, prop.img3].filter(img => img).map((img, idx) => (
                      <SwiperSlide key={idx}>
                        <img src={img} alt={`${prop.property_name} view ${idx + 1}`} />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                  <div className="property-type-tag">{prop.property_type}</div>
                </div>

                <div className="property-info">
                  <h3>{prop.property_name}</h3>
                  <div className="info-meta">
                    <span><FaUsers /> Max: {prop.capacity}</span>
                    <span><FaRupeeSign /> {prop.price_per_day}/day</span>
                  </div>
                  {/* Removed onClick from button to prevent event bubbling conflicts */}
                  <button className="view-details-btn">
                    <FaInfoCircle /> Check Availability & Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default PropertyBooking;