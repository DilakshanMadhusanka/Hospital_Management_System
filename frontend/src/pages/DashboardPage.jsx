import { useState, useEffect } from 'react';
import { Card, LoadingSpinner, Alert } from '../components/Common';
import { useAuth } from '../hooks/useAuth';
import { doctorService, patientService, appointmentService } from '../services/api';
import { Users, Calendar, TrendingUp } from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        let data = {};

        if (user?.role === 'admin') {
          const [doctors, patients, appointments] = await Promise.all([
            doctorService.getStats(),
            patientService.getStats(),
            appointmentService.getStats(),
          ]);
          data = {
            totalDoctors: doctors.data?.totalDoctors || 0,
            totalPatients: patients.data?.totalPatients || 0,
            totalAppointments: appointments.data?.totalAppointments || 0,
          };
        }

        setStats(data);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user?.role]);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-4xl font-bold text-primary mb-8">
        Welcome, {user?.name}!
      </h1>

      {error && <Alert type="error" message={error} />}

      {user?.role === 'admin' && stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Total Doctors</p>
                <p className="text-4xl font-bold text-primary mt-2">
                  {stats.totalDoctors}
                </p>
              </div>
              <Users size={40} className="text-accent opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Total Patients</p>
                <p className="text-4xl font-bold text-primary mt-2">
                  {stats.totalPatients}
                </p>
              </div>
              <Users size={40} className="text-success opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Appointments</p>
                <p className="text-4xl font-bold text-primary mt-2">
                  {stats.totalAppointments}
                </p>
              </div>
              <Calendar size={40} className="text-warning opacity-50" />
            </div>
          </Card>
        </div>
      )}

      {user?.role === 'patient' && (
        <Card>
          <h2 className="text-2xl font-bold text-primary mb-4">Dashboard</h2>
          <p className="text-gray-600 mb-6">
            Welcome to your patient dashboard. You can:
          </p>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <TrendingUp className="text-accent" size={20} />
              Browse available doctors and specializations
            </li>
            <li className="flex items-center gap-3">
              <TrendingUp className="text-accent" size={20} />
              Book appointments with your preferred doctors
            </li>
            <li className="flex items-center gap-3">
              <TrendingUp className="text-accent" size={20} />
              Manage your medical history and records
            </li>
            <li className="flex items-center gap-3">
              <TrendingUp className="text-accent" size={20} />
              Track your appointment history
            </li>
          </ul>
        </Card>
      )}

      {user?.role === 'doctor' && (
        <Card>
          <h2 className="text-2xl font-bold text-primary mb-4">Dashboard</h2>
          <p className="text-gray-600 mb-6">
            Welcome to your doctor dashboard. You can:
          </p>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <TrendingUp className="text-accent" size={20} />
              View upcoming appointments
            </li>
            <li className="flex items-center gap-3">
              <TrendingUp className="text-accent" size={20} />
              Add prescriptions and notes to appointments
            </li>
            <li className="flex items-center gap-3">
              <TrendingUp className="text-accent" size={20} />
              Manage your profile and specialization
            </li>
            <li className="flex items-center gap-3">
              <TrendingUp className="text-accent" size={20} />
              View patient medical histories
            </li>
          </ul>
        </Card>
      )}
    </div>
  );
};
