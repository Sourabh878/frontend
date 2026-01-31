import React, { useState, useEffect } from 'react';
import { FaFileExcel, FaRupeeSign, FaChartLine, FaDownload } from 'react-icons/fa';
import * as XLSX from 'xlsx';
import './SevaFinance.css';

const SevaFinance = () => {
  const [reportData, setReportData] = useState([]);
  const [stats, setStats] = useState({ daily: 0, monthly: 0, yearly: 0 });
  const API = import.meta.env.VITE_API_BASE_URL;
  const API_BASE = `${API}/api`;

  useEffect(() => {
    fetchFinanceData();
  }, []);

  const fetchFinanceData = async () => {
    try {
      const res = await fetch(`${API_BASE}/bookings/admin/all`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      setReportData(data);
      calculateStats(data);
    } catch (err) {
      console.error("Finance fetch error:", err);
    }
  };

  const calculateStats = (data) => {
    const now = new Date();
    let d = 0, m = 0, y = 0;

    data.forEach(item => {
      const bDate = new Date(item.seva_date);
      const price = parseFloat(item.price || 0);

      if (bDate.toDateString() === now.toDateString()) d += price;
      if (bDate.getMonth() === now.getMonth() && bDate.getFullYear() === now.getFullYear()) m += price;
      if (bDate.getFullYear() === now.getFullYear()) y += price;
    });

    setStats({ daily: d, monthly: m, yearly: y });
  };

  const downloadExcel = (filterType) => {
    const now = new Date();
    const filtered = reportData.filter(item => {
      const bDate = new Date(item.seva_date);
      if (filterType === 'daily') return bDate.toDateString() === now.toDateString();
      if (filterType === 'weekly') {
        const weekAgo = new Date();
        weekAgo.setDate(now.getDate() - 7);
        return bDate >= weekAgo;
      }
      if (filterType === 'monthly') return bDate.getMonth() === now.getMonth();
      return true; // yearly/all
    });

    // Format data for Excel
    const worksheetData = filtered.map(item => ({
      "Booking Date": new Date(item.seva_date).toLocaleDateString(),
      "Devotee Name": item.full_name || "N/A",
      "Seva Name": item.seva_name,
      "Price (₹)": item.price.toString(),
      "Status": item.status
    }));

    const ws = XLSX.utils.json_to_sheet(worksheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "FinanceReport");
    XLSX.writeFile(wb, `Temple_Report_${filterType}_${now.toLocaleDateString()}.xlsx`);
  };

  return (
    <div className="finance-container">
      <header className="finance-header">
        <h2><FaChartLine /> Financial Insights & Reporting</h2>
      </header>

      {/* Stats Overview */}
      <div className="stats-grid">
        <div className="stat-card daily">
          <FaRupeeSign className="icon" />
          <div className="info">
            <span>Today's Collection</span>
            <h3>₹{stats.daily}</h3>
          </div>
        </div>
        <div className="stat-card monthly">
          <FaRupeeSign className="icon" />
          <div className="info">
            <span>Monthly Total</span>
            <h3>₹{stats.monthly}</h3>
          </div>
        </div>
        <div className="stat-card yearly">
          <FaRupeeSign className="icon" />
          <div className="info">
            <span>Yearly Revenue</span>
            <h3>₹{stats.yearly}</h3>
          </div>
        </div>
      </div>

      {/* Report Download Section */}
      <section className="report-section">
        <h3><FaDownload /> Download Detailed Reports</h3>
        <p>Generate Excel sheets for bookkeeping and auditing purposes.</p>
        <div className="download-actions">
          <button onClick={() => downloadExcel('daily')}><FaFileExcel /> Daily Report</button>
          <button onClick={() => downloadExcel('weekly')}><FaFileExcel /> Weekly Devotee List</button>
          <button onClick={() => downloadExcel('monthly')}><FaFileExcel /> Monthly Summary</button>
          <button onClick={() => downloadExcel('yearly')}><FaFileExcel /> Yearly Records</button>
        </div>
      </section>
    </div>
  );
};

export default SevaFinance;