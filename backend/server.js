import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';
import User from './models/User.js';
import Doctor from './models/Doctor.js';
import Patient from './models/Patient.js';

// Import routes
import authRoutes from './routes/authRoutes.js';
import doctorRoutes from './routes/doctorRoutes.js';
import patientRoutes from './routes/patientRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';

// Load environment variables
dotenv.config();

const app = express();

// Connect to database and seed demo users
const initializeApp = async () => {
  await connectDB();

  const demoUsers = [
    {
      name: 'Admin User',
      email: 'admin@hospital.com',
      password: 'password123',
      phone: '0000000000',
      role: 'admin'
    },
    {
      name: 'Doctor User',
      email: 'doctor@hospital.com',
      password: 'password123',
      phone: '0000000001',
      role: 'doctor'
    },
    {
      name: 'Patient User',
      email: 'patient@hospital.com',
      password: 'password123',
      phone: '0000000002',
      role: 'patient'
    }
  ];

  for (const demoUser of demoUsers) {
    const existingUser = await User.findOne({ email: demoUser.email });
    if (!existingUser) {
      const user = await User.create(demoUser);
      if (demoUser.role === 'doctor') {
        await Doctor.create({
          userId: user._id,
          specialization: 'General Medicine',
          experience: 5,
          consultationFee: 500
        });
      }
      if (demoUser.role === 'patient') {
        await Patient.create({
          userId: user._id,
          dateOfBirth: new Date('1990-01-01'),
          gender: 'Male',
          address: '123 Main St',
          city: 'Cityville',
          state: 'State',
          postalCode: '12345',
          bloodGroup: 'O+'
        });
      }
      console.log(`Created demo ${demoUser.role} user: ${demoUser.email}`);
    }
  }
};

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

const startServer = () => {
  const server = app.listen(PORT, () => {
    console.log(`Server running in ${NODE_ENV} mode on port ${PORT}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Use a different PORT or stop the process currently listening on ${PORT}.`);
    } else {
      console.error('Server error:', error);
    }
    process.exit(1);
  });
};

initializeApp()
  .then(startServer)
  .catch((error) => {
    console.error('Failed to initialize app:', error);
    process.exit(1);
  });
