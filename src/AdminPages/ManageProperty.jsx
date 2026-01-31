import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx'; // npm install xlsx
import { FaPlus, FaTrash, FaCheck, FaTimes, FaFileExcel, FaRupeeSign } from 'react-icons/fa';
import { getToken } from '../utils/auth';
import PropertyManagementSection from './components/PropertyManagementSection';
import './ManageProperty.css';
import AdminNavbar from '../components/Navbar/AdminNavbar';
import Footer from '../pages/Footer';

const ManageProperty = () => {
    const [properties, setProperties] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [stats, setStats] = useState({ totalIncome: 0, pendingCount: 0 });
    const [activeTab, setActiveTab] = useState('bookings');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const token = getToken();
        const API = import.meta.env.VITE_API_BASE_URL;
        // Fetch properties, bookings, and income stats
        const [propRes, bookRes] = await Promise.all([
            fetch(`${API}/api/properties/active`, { headers: { 'Authorization': `Bearer ${token}` }}),
            fetch(`${API}/api/propertyBookings/all`, { headers: { 'Authorization': `Bearer ${token}`,'role':'ADMIN'}})
        ]);
        
        const props = await propRes.json();
        const books = await bookRes.json();
        
        setProperties(props);
        setBookings(books);
          
        // Calculate Income
        const income = books
            .filter(b => b.status === 'CONFIRMED')
            .reduce((acc, curr) => acc + parseFloat(curr.price_per_day), 0);
             

        setStats({
            totalIncome: income,
            pendingCount: books.filter(b => b.status === 'PENDING').length
        });
    };

    const exportToExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(bookings);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Bookings");
        XLSX.writeFile(workbook, "Temple_Bookings_Report.xlsx");
    };

    const handleStatusUpdate = async (id, newStatus) => {
        const API = import.meta.env.VITE_API_BASE_URL;
        await fetch(`${API}/api/propertyBookings/status/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}`,'role':'ADMIN' },
            body: JSON.stringify({ status: newStatus })
        });
        fetchData(); // Refresh
    };

    return (
        <div className="admin-booking-container">
            <AdminNavbar />
            <header className="admin-stats-header">
                <div className="stat-card gold">
                    <h3>Total Income</h3>
                    <p><FaRupeeSign /> {stats.totalIncome}</p>
                </div>
                <div className="stat-card orange">
                    <h3>Pending Requests</h3>
                    <p>{stats.pendingCount}</p>
                </div>
                <button className="export-btn" onClick={exportToExcel}>
                    <FaFileExcel /> Export to Excel
                </button>
            </header>

            <nav className="admin-tabs">
                <button className={activeTab === 'bookings' ? 'active' : ''} onClick={() => setActiveTab('bookings')}>Manage Bookings</button>
                <button className={activeTab === 'properties' ? 'active' : ''} onClick={() => setActiveTab('properties')}>Manage Properties</button>
            </nav>

            {activeTab === 'bookings' ? (
                <div className="table-responsive">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Devotee</th>
                                <th>Property</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(b => (
                                <tr key={b.booking_id}>
                                    <td>{b.user_name}</td>
                                    <td>{b.property_name}</td>
                                    <td>{new Date(b.booking_date).toLocaleDateString()}</td>
                                    <td><span className={`status-tag ${b.status}`}>{b.status}</span></td>
                                    <td>
                                        {b.status === 'PENDING' && (
                                            <>
                                                <button onClick={() => handleStatusUpdate(b.booking_id, 'CONFIRMED')} className="action-btn check"><FaCheck /></button>
                                                <button onClick={() => handleStatusUpdate(b.booking_id, 'REJECTED')} className="action-btn cross"><FaTimes /></button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                /* Property adding form and list goes here */
                <PropertyManagementSection properties={properties} refresh={fetchData} />
            )}
            <Footer />
        </div>
    );
};

export default ManageProperty;

