import React, { useState} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectFade, Autoplay } from 'swiper/modules';
import { FaUsers, FaRupeeSign, FaCalendarAlt, FaClock, FaClipboardList, FaArrowLeft } from 'react-icons/fa';
import DevoteeNavbar from '../components/Navbar/DevoteeNavbar';
import Footer from './Footer';
import { getToken, getUserId } from '../utils/auth';

// Swiper Styles (Must be imported in this order)
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import './PropertyDetails.css';

const PropertyDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { property } = location.state || {};

  const [bookingData, setBookingData] = useState({
    booking_date: '',
    time_slot: 'Full Day',
    function_type: ''
  });

  // Handle case where state is lost
  if (!property) {
    return (
      <div className="property-error-state">
        <p>Session expired or property not found.</p>
        <button onClick={() => navigate('/property-booking')}>Return to List</button>
      </div>
    );
  }

  const images = [property.img1, property.img2, property.img3].filter(Boolean);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    const token = getToken();
    const id = getUserId();

    if (!token) {
      alert("Please login to request a booking.");
      return;
    }

    try {
      const API = import.meta.env.VITE_API_BASE_URL;

      const res = await fetch(`${API}/api/propertyBookings/book`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...bookingData,
          property_id: property.property_id,
          user_id: id,
          status: 'PENDING'
        })
      });

      if (res.ok) {
        alert("Booking Request Sent! Admin will contact you for payment.");
        navigate('/home');
      }
    } catch (error) {
      console.error("Submission failed", error);
    }
  };

  return (
    <div className="prop-details-wrapper">
      <DevoteeNavbar />
      
      <main className="prop-details-container">
        {/* Navigation back */}
        <button className="back-link" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back to Hall List
        </button>

        <div className="prop-main-flex">
          
          {/* LEFT COLUMN: Media and Info */}
          <div className="prop-content-left">
            <section className="prop-slider-section">
              <Swiper
                modules={[Navigation, Pagination, EffectFade, Autoplay]}
                effect="fade"
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3500 }}
                className="prop-swiper-main"
              >
                {images.length > 0 ? images.map((img, i) => (
                  <SwiperSlide key={i}>
                    <img src={img} alt={`${property.property_name} view`} className="slide-img" />
                  </SwiperSlide>
                )) : (
                  <SwiperSlide>
                    <img src="https://via.placeholder.com/800x450?text=No+Image+Available" alt="Placeholder" />
                  </SwiperSlide>
                )}
              </Swiper>
            </section>

            <section className="prop-info-card">
              <div className="prop-header">
                <h1>{property.property_name}</h1>
                <span className="prop-badge">{property.property_type}</span>
              </div>

              <div className="prop-stats">
                <div className="stat-box">
                  <FaUsers /> <span>Capacity: {property.capacity}</span>
                </div>
                <div className="stat-box">
                  <FaRupeeSign /> <span>Rate: {property.price_per_day} / Day</span>
                </div>
              </div>

              <div className="prop-desc">
                <h3>Sacred Space Description</h3>
                <p>{property.description || "A serene environment dedicated to temple rituals and community celebrations."}</p>
              </div>

              <div className="prop-rules">
                <h3><FaClipboardList /> Temple Guidelines</h3>
                <pre>{property.rules || "Please maintain the sanctity of the premises. No non-vegetarian food allowed."}</pre>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Sticky Form */}
          <aside className="prop-sidebar-right">
            <div className="booking-card-sticky">
              <div className="price-display">
                <span className="label">Total Booking Amount</span>
                <span className="amount">₹{property.price_per_day}</span>
              </div>

              <form onSubmit={handleBookingSubmit} className="booking-request-form">
                <div className="form-item">
                  <label><FaCalendarAlt /> Preferred Date</label>
                  <input 
                    type="date" 
                    required 
                    min={new Date().toISOString().split('T')[0]} // Prevent past dates
                    onChange={e => setBookingData({...bookingData, booking_date: e.target.value})} 
                  />
                </div>

                <div className="form-item">
                  <label><FaClock /> Required Slot</label>
                  <select onChange={e => setBookingData({...bookingData, time_slot: e.target.value})}>
                    <option value="Full Day">Full Day (6:00 AM - 10:00 PM)</option>
                    <option value="Morning">Morning (6:00 AM - 2:00 PM)</option>
                    <option value="Evening">Evening (3:00 PM - 10:00 PM)</option>
                  </select>
                </div>

                <div className="form-item">
                  <label>Purpose / Function Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Marriage Rituals" 
                    required 
                    onChange={e => setBookingData({...bookingData, function_type: e.target.value})} 
                  />
                </div>

                <button type="submit" className="booking-submit-btn">
                  Confirm Booking Request
                </button>
                <p className="payment-note">Payment to be finalized at the temple office after approval.</p>
              </form>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PropertyDetails;