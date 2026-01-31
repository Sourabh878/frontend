import React, { useState, useEffect } from 'react';
import { FaQrcode, FaDownload, FaPray } from 'react-icons/fa';
import './SevaBooking.css';
import DevoteeNavbar from '../components/Navbar/DevoteeNavbar';
import { getToken, getUserId } from '../utils/auth';
import Footer from './Footer';

const SevaBooking = () => {
  // 1. State hooks
  const [sevas, setSevas] = useState([]);
  const [step, setStep] = useState(1); // 1: Select, 2: Details, 3: Receipt
  const [selectedSeva, setSelectedSeva] = useState(null);
  const [formData, setFormData] = useState({ devoteeName: '', gothra: '', star: '', date: '' });
  const [loading, setLoading] = useState(false);

  // 2. Configuration and Auth variables
  // Defined at the top to avoid ReferenceErrors
  const API = import.meta.env.VITE_API_BASE_URL;
  const API_BASE = `${API}/api`;
  const token = getToken();
  const userId = getUserId();

  // 3. Fetch Sevas on mount
  useEffect(() => {
    if (!token) return; // Guard clause if user isn't logged in

    fetch(`${API_BASE}/sevas`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setSevas(data);
        }
      })
      .catch((err) => console.error("Error fetching sevas:", err));
  }, [API_BASE, token]);

  // 4. Form Handlers
  const handleBookingSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          user_id: userId,
          seva_id: selectedSeva.seva_id,
          seva_date: formData.date,
          status: 'CONFIRMED'
        })
      });

      if (response.ok) {
        setStep(3);
      } else {
        throw new Error("Failed to save booking");
      }
    } catch (error) {
      alert("Booking failed. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <DevoteeNavbar />

      <div className="seva-page">
        {/* Step Indicator */}
        <div className="step-wizard">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Select Seva</div>
          <div className="line"></div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Payment</div>
          <div className="line"></div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Receipt</div>
        </div>

        {/* Step 1: Selection */}
        {step === 1 && (
          <div className="seva-selection">
            <h2 className="title">Select a Sacred Offering</h2>
            <div className="sevas-grid">
              {sevas.map((seva) => (
                <div key={seva.seva_id} className="seva-card">
                  <h3>{seva.seva_name}</h3>
                  <p>{seva.description}</p>
                  <div className="price">₹{seva.price}</div>
                  <button onClick={() => { setSelectedSeva(seva); setStep(2); }}>
                    Select Seva
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Payment & Details */}
        {step === 2 && selectedSeva && (
          <div className="payment-container">
            <div className="details-form">
              <h3>Devotee Details</h3>
              <input 
                type="text" 
                placeholder="Name for Sankalpa" 
                onChange={(e) => setFormData({ ...formData, devoteeName: e.target.value })} 
              />
              <input 
                type="text" 
                placeholder="Gothra" 
                onChange={(e) => setFormData({ ...formData, gothra: e.target.value })} 
              />
              <input 
                type="date" 
                onChange={(e) => setFormData({ ...formData, date: e.target.value })} 
              />
            </div>

            <div className="upi-payment">
              <h3>Scan to Pay: ₹{selectedSeva.price}</h3>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=temple@upi&pn=Temple&am=${selectedSeva.price}`} 
                alt="UPI QR" 
              />
              <button className="confirm-btn" onClick={handleBookingSubmit} disabled={loading}>
                {loading ? "Confirming..." : "I have paid - Confirm Booking"}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Receipt */}
        {step === 3 && (
          <div className="receipt-box">
            <div className="receipt-header">
              <FaPray className="icon" />
              <h2>Booking Confirmed!</h2>
              <p>Your Seva has been scheduled for {formData.date}</p>
            </div>
            <div className="receipt-details">
              <p><strong>Devotee:</strong> {formData.devoteeName}</p>
              <p><strong>Seva:</strong> {selectedSeva?.seva_name}</p>
              <p><strong>Gothra:</strong> {formData.gothra}</p>
            </div>
            <button className="download-btn" onClick={() => window.print()}>
              <FaDownload /> Download Receipt
            </button>
            <button className="home-btn" onClick={() => window.location.href = '/'}>
              Back to Home
            </button>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default SevaBooking;