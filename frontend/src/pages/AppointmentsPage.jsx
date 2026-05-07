import { useState, useEffect } from 'react';
import { Card, LoadingSpinner, EmptyState, Button, Input, Select, Alert } from '../components/Common';
import { appointmentService, patientService, doctorService } from '../services/api';
import { Calendar, Clock, User, Stethoscope } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const AppointmentsPage = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBookForm, setShowBookForm] = useState(false);
  const [bookingData, setBookingData] = useState({
    doctorId: '',
    appointmentDate: '',
    timeSlot: '',
    reason: '',
  });
  const [bookingError, setBookingError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (user?.role === 'patient') {
          const doctorsData = await doctorService.getAllDoctors();
          setDoctors(doctorsData.data || []);
        }

        const appointmentsData = await appointmentService.getAllAppointments();
        setAppointments(appointmentsData.data || []);
      } catch (err) {
        setError('Failed to load data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user?.role]);

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setBookingError(null);

    if (!bookingData.doctorId || !bookingData.appointmentDate || !bookingData.timeSlot || !bookingData.reason) {
      setBookingError('Please fill all fields');
      return;
    }

    try {
      const selectedDoctor = doctors.find(d => d._id === bookingData.doctorId);
      const patient = await patientService.getPatientById(user.id);

      await appointmentService.bookAppointment({
        patientId: patient._id,
        doctorId: bookingData.doctorId,
        appointmentDate: new Date(bookingData.appointmentDate),
        timeSlot: bookingData.timeSlot,
        reason: bookingData.reason,
      });

      setShowBookForm(false);
      setBookingData({
        doctorId: '',
        appointmentDate: '',
        timeSlot: '',
        reason: '',
      });

      // Refresh appointments
      const updatedAppointments = await appointmentService.getAllAppointments();
      setAppointments(updatedAppointments.data || []);
      setError(null);
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Failed to book appointment');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-primary">Appointments</h1>
        {user?.role === 'patient' && (
          <Button
            variant="primary"
            onClick={() => setShowBookForm(!showBookForm)}
          >
            {showBookForm ? 'Cancel' : '+ Book Appointment'}
          </Button>
        )}
      </div>

      {error && <Alert type="error" message={error} />}

      {showBookForm && (
        <Card className="mb-8">
          <h2 className="text-2xl font-bold text-primary mb-6">Book New Appointment</h2>

          {bookingError && (
            <Alert type="error" message={bookingError} onClose={() => setBookingError(null)} />
          )}

          <form onSubmit={handleBookAppointment} className="space-y-4">
            <Select
              label="Select Doctor"
              value={bookingData.doctorId}
              onChange={(e) => setBookingData({ ...bookingData, doctorId: e.target.value })}
              options={doctors.map(d => ({
                value: d._id,
                label: `${d.userId?.name} - ${d.specialization}`,
              }))}
            />

            <Input
              label="Appointment Date"
              type="date"
              value={bookingData.appointmentDate}
              onChange={(e) => setBookingData({ ...bookingData, appointmentDate: e.target.value })}
            />

            <Select
              label="Time Slot"
              value={bookingData.timeSlot}
              onChange={(e) => setBookingData({ ...bookingData, timeSlot: e.target.value })}
              options={[
                { value: '09:00-09:30', label: '09:00 AM - 09:30 AM' },
                { value: '09:30-10:00', label: '09:30 AM - 10:00 AM' },
                { value: '10:00-10:30', label: '10:00 AM - 10:30 AM' },
                { value: '10:30-11:00', label: '10:30 AM - 11:00 AM' },
                { value: '14:00-14:30', label: '02:00 PM - 02:30 PM' },
                { value: '14:30-15:00', label: '02:30 PM - 03:00 PM' },
                { value: '15:00-15:30', label: '03:00 PM - 03:30 PM' },
                { value: '15:30-16:00', label: '03:30 PM - 04:00 PM' },
              ]}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reason for Visit
              </label>
              <textarea
                value={bookingData.reason}
                onChange={(e) => setBookingData({ ...bookingData, reason: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                rows="4"
                placeholder="Describe your symptoms or reason for visit"
              ></textarea>
            </div>

            <Button variant="primary" size="lg" type="submit" className="w-full">
              Confirm Booking
            </Button>
          </form>
        </Card>
      )}

      {appointments.length === 0 ? (
        <EmptyState message="No appointments found" />
      ) : (
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <Card key={appointment._id} className="hover:shadow-lg transition">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                    <Stethoscope size={20} />
                    {appointment.doctorId?.userId?.name || 'Doctor'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Specialization: {appointment.doctorId?.specialization}
                  </p>
                  <p className="text-sm text-gray-600">
                    Patient: {appointment.patientId?.userId?.name || 'Patient'}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="flex items-center gap-2 text-gray-700">
                    <Calendar size={18} className="text-accent" />
                    <strong>
                      {new Date(appointment.appointmentDate).toLocaleDateString()}
                    </strong>
                  </p>
                  <p className="flex items-center gap-2 text-gray-700">
                    <Clock size={18} className="text-accent" />
                    <strong>{appointment.timeSlot}</strong>
                  </p>
                  <p className={`inline-block px-3 py-1 rounded text-sm font-semibold ${
                    appointment.status === 'scheduled' ? 'bg-blue-100 text-accent' :
                    appointment.status === 'completed' ? 'bg-green-100 text-success' :
                    appointment.status === 'cancelled' ? 'bg-red-100 text-danger' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-1">Reason:</p>
                <p className="text-sm text-gray-600">{appointment.reason}</p>
              </div>

              {appointment.notes && (
                <div className="bg-blue-50 p-3 rounded mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Notes:</p>
                  <p className="text-sm text-gray-600">{appointment.notes}</p>
                </div>
              )}

              {appointment.prescription && (
                <div className="bg-green-50 p-3 rounded">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Prescription:</p>
                  <p className="text-sm text-gray-600">{appointment.prescription}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
