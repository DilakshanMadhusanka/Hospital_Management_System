import { useState, useEffect } from 'react';
import { Card, LoadingSpinner, EmptyState, Alert } from '../components/Common';
import { patientService } from '../services/api';
import { Mail, Phone, MapPin, Droplets } from 'lucide-react';

export const PatientsPage = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await patientService.getAllPatients();
        setPatients(response.data || []);
      } catch (err) {
        setError('Failed to load patients');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-4xl font-bold text-primary mb-8">Patients</h1>

      {error && <Alert type="error" message={error} />}

      {patients.length === 0 ? (
        <EmptyState message="No patients found" />
      ) : (
        <div className="space-y-4">
          {patients.map((patient) => (
            <Card key={patient._id} className="hover:shadow-lg transition">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {patient.userId?.name}
                  </h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                      <Mail size={16} /> {patient.userId?.email}
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone size={16} /> {patient.userId?.phone}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                      <MapPin size={16} />
                      {patient.city}, {patient.state}
                    </p>
                    <p className="flex items-center gap-2">
                      <Droplets size={16} className="text-danger" />
                      Blood Group: <strong>{patient.bloodGroup}</strong>
                    </p>
                  </div>
                </div>
              </div>

              {patient.medicalHistory && (
                <div className="mt-4 p-3 bg-gray-50 rounded">
                  <p className="text-sm font-semibold text-gray-700 mb-1">
                    Medical History:
                  </p>
                  <p className="text-sm text-gray-600">{patient.medicalHistory}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
