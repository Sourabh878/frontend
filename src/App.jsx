import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import DevoteeDashboard from './pages/DevoteeDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import EventsPage from './pages/EventsPage';
import EventsManage from './AdminPages/EventsManage';
import DevoteeNavbar from './components/Navbar/DevoteeNavbar';
import HomeNavbar from './components/Navbar/HomeNavbar';
import SevaBooking from './pages/SevaBooking';
import ManageSevas from './AdminPages/ManageSevas';
import InvitationPage from './pages/InvitationPage';
import PropertyBooking from './pages/PropertyBooking';
import PropertyDetails from './pages/PropertyDetails';
import ManageProperty from './AdminPages/ManageProperty';
import TempleHistory from './pages/TempleHistory';
import ScholarshipPage from './pages/ScholarshipPage';
import AdminScholarship from './AdminPages/AdminScholarship';

function App() {
  return (

    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/Home"
        element={
          <ProtectedRoute role="DEVOTEE">
            <Home Navbars={DevoteeNavbar}/>
          </ProtectedRoute>
        }

      />


      <Route
        path="/sevas"
        element={
          <ProtectedRoute role="DEVOTEE">
            <SevaBooking />
          </ProtectedRoute>
        }

      />

      <Route
        path="/Scholarship"
        element={
          <ProtectedRoute role="DEVOTEE">
            <ScholarshipPage />
          </ProtectedRoute>
        }

      />


      <Route
        path="/"
        element={
            <Home Navbars={HomeNavbar}/>
        }
      />


      <Route
        path="/events"
        element={
          <ProtectedRoute role="DEVOTEE">
            <EventsPage />
          </ProtectedRoute>
        }

      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute role="ADMIN">
          <EventsManage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/sevas"
        element={
          <ProtectedRoute role="ADMIN">
            <ManageSevas />
          </ProtectedRoute>
        }
      />


      <Route
        path="/admin/scholarships"
        element={
          <ProtectedRoute role="ADMIN">
            <AdminScholarship />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/properties"
        element={
          <ProtectedRoute role="ADMIN">
            <ManageProperty />
          </ProtectedRoute>
        }
      />

      <Route
        path="admin/News"
        element={
          <ProtectedRoute role="ADMIN">
            <EventsManage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/invitation"
        element={
          <ProtectedRoute role="DEVOTEE">
             <InvitationPage />
          </ProtectedRoute>
        }
      />


      <Route
        path="/property"
        element={
          <ProtectedRoute role="DEVOTEE">
             <PropertyBooking />
          </ProtectedRoute>
        }
      />

        <Route
        path="/history"
        element={
          <ProtectedRoute role="DEVOTEE">
             <TempleHistory />
          </ProtectedRoute>
        }
      />
       
        <Route
        path="/property/:id"
        element={
          <ProtectedRoute role="DEVOTEE">
             <PropertyDetails />
          </ProtectedRoute>
        }
      />




    </Routes>

    
  );
}

export default App;
