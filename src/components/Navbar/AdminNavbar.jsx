import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { logout } from '../../utils/auth';
import logo from '../../assets/logo.png';
import "./Navbar.css";

function AdminNavbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar admin">
      <div className="nav-logo">
        <img  src={logo} alt="Temple Logo" />
        <span>Admin Portal</span>
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        ☰
      </div>

      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li><Link to="/admin/News">Manage News</Link></li>
        <li><Link to="/admin/sevas">Manage Sevas</Link></li>
        <li><Link to="/admin/properties">Property Bookings</Link></li>
        <li><Link to="/admin/scholarships">Scholarships</Link></li>
        {/* <li><Link to="/admin/queries">Queries</Link></li> */}
        {/* <li><Link to="/admin/donations">Donations</Link></li> */}
      </ul>

      <button className="logout-btn" onClick={handleLogout}>Logout</button>
    </nav>
  );
}

export default AdminNavbar;
