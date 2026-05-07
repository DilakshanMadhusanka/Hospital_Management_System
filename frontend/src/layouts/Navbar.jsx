import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, LogOut, Home, Users, Calendar, BarChart3 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  if (!isAuthenticated) {
    return (
      <nav className="bg-primary text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-accent">
            🏥 HMS
          </Link>
          <div className="space-x-4">
            <Link to="/login" className="hover:text-accent transition">
              Login
            </Link>
            <Link to="/register" className="bg-accent text-white px-4 py-2 rounded hover:bg-blue-600 transition">
              Register
            </Link>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-primary text-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-accent">
          🏥 HMS
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {user?.role === 'admin' && (
            <>
              <Link to="/dashboard" className="hover:text-accent flex items-center gap-2 transition">
                <Home size={18} /> Dashboard
              </Link>
              <Link to="/doctors" className="hover:text-accent flex items-center gap-2 transition">
                <Users size={18} /> Doctors
              </Link>
              <Link to="/patients" className="hover:text-accent flex items-center gap-2 transition">
                <Users size={18} /> Patients
              </Link>
              <Link to="/appointments" className="hover:text-accent flex items-center gap-2 transition">
                <Calendar size={18} /> Appointments
              </Link>
            </>
          )}

          {user?.role === 'doctor' && (
            <>
              <Link to="/dashboard" className="hover:text-accent flex items-center gap-2 transition">
                <Home size={18} /> Dashboard
              </Link>
              <Link to="/appointments" className="hover:text-accent flex items-center gap-2 transition">
                <Calendar size={18} /> Appointments
              </Link>
            </>
          )}

          {user?.role === 'patient' && (
            <>
              <Link to="/dashboard" className="hover:text-accent flex items-center gap-2 transition">
                <Home size={18} /> Dashboard
              </Link>
              <Link to="/doctors" className="hover:text-accent flex items-center gap-2 transition">
                <Users size={18} /> Doctors
              </Link>
              <Link to="/appointments" className="hover:text-accent flex items-center gap-2 transition">
                <Calendar size={18} /> My Appointments
              </Link>
            </>
          )}

          <div className="flex items-center gap-4 border-l pl-6">
            <span className="text-sm text-gray-400">{user?.name}</span>
            <button
              onClick={handleLogout}
              className="bg-danger hover:bg-red-600 px-3 py-2 rounded flex items-center gap-2 transition"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-secondary px-4 py-4 space-y-4">
          {user?.role === 'admin' && (
            <>
              <Link to="/dashboard" className="block hover:text-accent">Dashboard</Link>
              <Link to="/doctors" className="block hover:text-accent">Doctors</Link>
              <Link to="/patients" className="block hover:text-accent">Patients</Link>
              <Link to="/appointments" className="block hover:text-accent">Appointments</Link>
            </>
          )}

          {user?.role === 'doctor' && (
            <>
              <Link to="/dashboard" className="block hover:text-accent">Dashboard</Link>
              <Link to="/appointments" className="block hover:text-accent">Appointments</Link>
            </>
          )}

          {user?.role === 'patient' && (
            <>
              <Link to="/dashboard" className="block hover:text-accent">Dashboard</Link>
              <Link to="/doctors" className="block hover:text-accent">Doctors</Link>
              <Link to="/appointments" className="block hover:text-accent">My Appointments</Link>
            </>
          )}

          <button
            onClick={handleLogout}
            className="w-full bg-danger hover:bg-red-600 text-white px-3 py-2 rounded mt-4"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};
