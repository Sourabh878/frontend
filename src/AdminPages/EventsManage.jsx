import React, { useState, useEffect } from 'react';
import { FaCalendarAlt, FaBullhorn, FaTrash, FaPlus, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import './EventsManage.css';
import AdminNavbar from '../components/Navbar/AdminNavbar';
import { getToken } from '../utils/auth';
import Footer from '../pages/Footer';

const EventsManage = () => {
  const [activeTab, setActiveTab] = useState('events');
  const [events, setEvents] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(false);

  // Form States
const [eventForm, setEventForm] = useState({
  title: '',
  description: '',
  event_date: '',
  image: null
});


  const [annForm, setAnnForm] = useState({ title: '' });

  const API = import.meta.env.VITE_API_BASE_URL;
  
  const API_BASE = `${API}/api`;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const token=getToken();
    try {
      const [evRes, annRes] = await Promise.all([
        fetch(`${API_BASE}/news/upcoming`,
          {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // 2. Pass the Authorization header
          'Authorization': `Bearer ${token}` 
        }
      }
        ),
        fetch(`${API_BASE}/announcements`,
          {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // 2. Pass the Authorization header
          'Authorization': `Bearer ${token}` 
        }

      }
        )
      ]);
      if (evRes.ok) setEvents(await evRes.json());
      if (annRes.ok) setAnnouncements(await annRes.json());
    } catch (err) {
      console.error("Error fetching admin data:", err);
    } finally {
      setLoading(false);
    }
  };

  // --- Handlers ---
  const handleEventSubmit = async (e) => {
  e.preventDefault();
  const token = getToken();

  const formData = new FormData();
  formData.append("title", eventForm.title);
  formData.append("description", eventForm.description);
  formData.append("event_date", eventForm.event_date);
  if (eventForm.image) {
    formData.append("image", eventForm.image);
  }

  const res = await fetch(`${API_BASE}/news`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "role": "ADMIN"
      // ❌ DO NOT set Content-Type here
    },
    body: formData
  });

  if (res.ok) {
    setEventForm({ title: "", description: "", event_date: "", image: null });
    fetchData();
  }
};


  const handleAnnSubmit = async (e) => {
    e.preventDefault();
    const token=getToken();
    const res = await fetch(`${API_BASE}/announcements`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json','Authorization': `Bearer ${token}`,'role':'ADMIN'},
      body: JSON.stringify({ ...annForm, is_active: true }),
    
    });

    if (res.ok) {
      setAnnForm({ title: '' });
      fetchData();
    }
  };

  const handleDelete = async (type, id) => {
    const token=getToken();
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    const endpoint = type === 'event' ? `news/${id}` : `announcements/${id}`;
    const res = await fetch(`${API_BASE}/${endpoint}`, 
      { method: 'DELETE',      
        headers: { 'Content-Type': 'application/json','Authorization': `Bearer ${token}`,'role':'ADMIN'},
       
 });
    if (res.ok) fetchData();
  };

  return (
    <div className="admin-page-container">


    <AdminNavbar />
   
    <div className="admin-dashboard-container">
      {/* Sidebar */}
      <nav className="admin-sidebar1">
        <div className="sidebar-brand">
          <span className="temple-icon">🛕</span>
          <h2>Temple Admin</h2>
        </div>
        <ul className="sidebar-menu">
          <li className={activeTab === 'events' ? 'active' : ''} onClick={() => setActiveTab('events')}>
            <FaCalendarAlt /> <span>Events & News</span>
          </li>
          <li className={activeTab === 'announcements' ? 'active' : ''} onClick={() => setActiveTab('announcements')}>
            <FaBullhorn /> <span>Announcements</span>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <main className="admin-content">
        {activeTab === 'events' ? (
          <section className="manage-section">
            <div className="content-header">
              <h1>Manage News & Events</h1>
              <p>Add new celebrations or update current news for devotees.</p>
            </div>

            <form className="admin-card-form" onSubmit={handleEventSubmit}>
              <div className="form-grid">
                <div className="input-group">
                  <label>Event Title</label>
                  <input type="text" value={eventForm.title} onChange={e => setEventForm({...eventForm, title: e.target.value})} placeholder="e.g. Maha Shivratri 2026" required />
                </div>
                <div className="input-group">
                  <label>Event Date</label>
                  <input type="date" value={eventForm.event_date} onChange={e => setEventForm({...eventForm, event_date: e.target.value})} required />
                </div>
                <div className="input-group full-width">
                  <label>Image</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={e => setEventForm({ ...eventForm, image: e.target.files[0] })}
                  />          
                        </div>
                <div className="input-group full-width">
                  <label>Description</label>
                  <textarea value={eventForm.description} onChange={e => setEventForm({...eventForm, description: e.target.value})} placeholder="Describe the event details..." required />
                </div>
              </div>
              <button type="submit" className="btn-primary"><FaPlus /> Add Event</button>
            </form>

            <div className="data-display-card">
              <h3>Existing Events</h3>
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Title</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map(ev => (
      
                      
                      <tr key={ev.news_id}>
                        <td>{new Date(ev.event_date).toLocaleDateString()}</td>
                        <td className="bold">{ev.title}</td>
                        <td>
                          <button className="btn-delete" onClick={() => handleDelete('event', ev.news_id)}><FaTrash /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ) : (
          <section className="manage-section">
            <div className="content-header">
              <h1>News Ticker Announcements</h1>
              <p>Manage the live scrolling messages shown to visitors.</p>
            </div>

            <form className="admin-card-form single-row" onSubmit={handleAnnSubmit}>
              <input type="text" value={annForm.title} onChange={e => setAnnForm({...annForm, title: e.target.value})} placeholder="Type announcement here..." required />
              <button type="submit" className="btn-primary"><FaPlus /> Post</button>
            </form>

            <div className="data-display-card">
              <h3>Current Announcements</h3>
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Message</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {announcements.map(ann => (
                      <tr key={ann.id}>
                        <td>✨ {ann.title}</td>
                        <td><span className="status-tag active"><FaCheckCircle /> Live</span></td>
                        <td>
                          <button className="btn-delete" onClick={() => handleDelete('announcement', ann.announcement_id)}><FaTrash /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
    <Footer />
     </div>
  );
};

export default EventsManage;