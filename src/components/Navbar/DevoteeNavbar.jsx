import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { logout } from '../../utils/auth';
import logo from '../../assets/logo.png';
import "./Navbar.css";

function DevoteeNavbar() {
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
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/home">
        <img src={logo} alt="Temple Logo" />
        </Link>
        <span>Shree Mahavishnu Temple</span>
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        ☰
      </div>

      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li><Link to="/Home">Home</Link></li>
        <li><Link to="/sevas">Seva Services</Link></li>
        <li><Link to="/property">Bookings</Link></li>
        {/* <li><Link to="/donations">Donations</Link></li> */}
        <li><Link to="/Scholarship">Scholarship</Link></li>
        {/* <li><Link to="/queries">Query</Link></li> */}
        {/* <li><Link to="/priests">Priests</Link></li> */}
        <li><Link to="/history">Temple History</Link></li>
        <li><Link to="/events">News & Events</Link></li>
      </ul>

      <button className="logout-btn" onClick={handleLogout}>Logout</button>
    </nav>
  );
}

export default DevoteeNavbar;
