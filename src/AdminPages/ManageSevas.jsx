import React, { useState, useEffect } from 'react';
import { FaPlus, FaFilter, FaUserFriends, FaCheckCircle } from 'react-icons/fa';
import AdminNavbar from '../components/Navbar/AdminNavbar';
import Footer from '../pages/Footer';
import { getToken } from '../utils/auth';
import './ManageSevas.css';
import SevaFinance from './components/SevaFinance';

const ManageSevas = () => {
  const [sevas, setSevas] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [filterSeva, setFilterSeva] = useState('All');
  const [newSeva, setNewSeva] = useState({ seva_name: '', description: '', price: '', max_bookings: '' });


  const API = import.meta.env.VITE_API_BASE_URL;
  const API_BASE = `${API}/api`;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const token = getToken();
    try {
      const [sevaRes, bookRes] = await Promise.all([
        fetch(`${API_BASE}/sevas`, { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch(`${API_BASE}/bookings/admin/all`, { headers: { 'Authorization': `Bearer ${token}` } })
      ]);
      if (sevaRes.ok) setSevas(await sevaRes.json());
      if (bookRes.ok) setBookings(await bookRes.json());
    } catch (err) { console.error(err); }
  };

  const handleAddSeva = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_BASE}/sevas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
      body: JSON.stringify(newSeva)
    });
    if (res.ok) {
      setNewSeva({ seva_name: '', description: '', price: '', max_bookings: '' });
      fetchData();
    }
  };

  const filteredBookings = filterSeva === 'All' 
    ? bookings 
    : bookings.filter(b => b.seva_name === filterSeva);

  return (
    <div className="manage-sevas-page-wrapper">
      <AdminNavbar />
    <div className="admin-layout-wrapper">

      <main className="manage-sevas-main">
        <header className="page-title-area">
          <h1>Seva Management Portal</h1>
          <p>Configure ritual offerings and monitor devotee bookings.</p>
        </header>

        <div className="responsive-content-stack">
          {/* Left Column: Form */}
          <section className="management-card form-section">
            <div className="card-top">
              <FaPlus className="icon" /> <h2>Create New Seva</h2>
            </div>
            <form onSubmit={handleAddSeva} className="seva-form">
              <div className="input-field">
                <label>Seva Name</label>
                <input type="text" placeholder="e.g. Rudra Abhishek" value={newSeva.seva_name} onChange={e => setNewSeva({...newSeva, seva_name: e.target.value})} required />
              </div>
              <div className="input-field">
                <label>Description</label>
                <textarea placeholder="Enter ritual details..." value={newSeva.description} onChange={e => setNewSeva({...newSeva, description: e.target.value})} required />
              </div>
              <div className="input-row-flex">
                <div className="input-field">
                  <label>Price (₹)</label>
                  <input type="number" value={newSeva.price} onChange={e => setNewSeva({...newSeva, price: e.target.value})} required />
                </div>
                <div className="input-field">
                  <label>Max Daily</label>
                  <input type="number" value={newSeva.max_bookings} onChange={e => setNewSeva({...newSeva, max_bookings: e.target.value})} />
                </div>
              </div>
              <button type="submit" className="submit-seva-btn">Publish Seva</button>
            </form>
          </section>

          {/* Right Column: Table */}
          <section className="management-card table-section">
            <div className="card-top flex-header">
              <div className="header-left">
                <FaUserFriends className="icon" /> <h2>Devotee List</h2>
              </div>
              <div className="header-right">
                <FaFilter />
                <select value={filterSeva} onChange={(e) => setFilterSeva(e.target.value)}>
                  <option value="All">All Sevas</option>
                  {sevas.map(s => <option key={s.seva_id} value={s.seva_name}>{s.seva_name}</option>)}
                </select>
              </div>
            </div>

            <div className="scrollable-table-box">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Devotee</th>
                    <th>Seva</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map(book => (
                    <tr key={book.booking_id}>
                      <td>{new Date(book.seva_date).toLocaleDateString()}</td>
                      <td className="bold-name">{book.full_name || 'Guest'}</td>
                      <td><span className="pill-orange">{book.seva_name}</span></td>
                      <td><span className="status-confirmed"><FaCheckCircle /> {book.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
      <SevaFinance />
      <Footer />
    </div>
    </div>
  );
};

export default ManageSevas;