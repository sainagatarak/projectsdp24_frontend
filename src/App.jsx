import { Routes, Route, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Careers from './pages/Careers';
import CareerDetail from './pages/CareerDetail';
import Counselors from './pages/Counselors';
import Schedule from './pages/Schedule';
import Resources from './pages/Resources';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Dashboard from './pages/admin/Dashboard';
import ManageResources from './pages/admin/ManageResources';
import ManageConnections from './pages/admin/ManageConnections';
import CounselorDashboard from './pages/counselor/CounselorDashboard';
import './App.css';

export default function App() {
  const { isAdmin } = useAuth();
  const location = useLocation();

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:id" element={<CareerDetail />} />
          <Route path="/counselors" element={<Counselors />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/resources" element={<Resources />} />

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />

          {/* Admin Routes */}
          <Route path="/admin" element={isAdmin ? <Dashboard /> : <Home />} />
          <Route path="/admin/resources" element={isAdmin ? <ManageResources /> : <Home />} />
          <Route path="/admin/connections" element={isAdmin ? <ManageConnections /> : <Home />} />

          {/* Counselor Route */}
          <Route path="/counselor" element={<CounselorDashboard />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}
