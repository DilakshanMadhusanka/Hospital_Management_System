import { useState, useEffect } from 'react';
import { Card, LoadingSpinner, EmptyState, Button, Alert } from '../components/Common';
import { doctorService } from '../services/api';
import { MapPin, Award, Star } from 'lucide-react';

export const DoctorsPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await doctorService.getAllDoctors();
        setDoctors(response.data || []);
      } catch (err) {
        setError('Failed to load doctors');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-4xl font-bold text-primary mb-8">Find a Doctor</h1>

      {error && <Alert type="error" message={error} />}

      {doctors.length === 0 ? (
        <EmptyState message="No doctors available" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <Card key={doctor._id} className="hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-primary">
                    {doctor.userId?.name}
                  </h3>
                  <p className="text-accent font-semibold">
                    {doctor.specialization}
                  </p>
                </div>
                {doctor.averageRating > 0 && (
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                    <Star size={16} className="text-warning fill-warning" />
                    <span className="text-sm font-semibold">{doctor.averageRating}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2 mb-4 text-sm text-gray-600">
                <p className="flex items-center gap-2">
                  <Award size={16} />
                  {doctor.experience} years experience
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={16} />
                  {doctor.licenseNumber ? `License: ${doctor.licenseNumber}` : 'License: Not provided'}
                </p>
              </div>

              {doctor.bio && (
                <p className="text-gray-600 text-sm mb-4">{doctor.bio}</p>
              )}

              <div className="flex items-center justify-between">
                <p className="text-accent font-bold">
                  ₹{doctor.consultationFee}
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setSelectedDoctor(doctor)}
                >
                  Book Now
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {selectedDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-md w-full">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Book Appointment
            </h2>
            <p className="text-gray-600 mb-4">
              Booking with: <strong>{selectedDoctor.userId?.name}</strong>
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Appointment booking feature coming soon. Please use the appointments page to book.
            </p>
            <Button
              variant="secondary"
              onClick={() => setSelectedDoctor(null)}
              className="w-full"
            >
              Close
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
};
