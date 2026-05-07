# Hospital Management System - Full Setup Guide

## 🏥 Project Overview

This is a production-ready Hospital Management System built with:
- **Backend**: Node.js + Express + MongoDB
- **Frontend**: React (Vite) + Tailwind CSS
- **Authentication**: JWT
- **Deployment**: Render (Backend) + Vercel (Frontend)

## 📋 Prerequisites

Before you begin, ensure you have installed:
- Node.js v16+ and npm v8+
- MongoDB Atlas account (free tier works)
- Git
- A code editor (VS Code recommended)

## 🚀 Quick Start (Local Development)

### 1. Clone and Navigate
```bash
cd hospital_management_system
```

### 2. Setup Backend

#### 2.1 Navigate to backend folder
```bash
cd backend
```

#### 2.2 Create .env file
```bash
cp .env.example .env
```

#### 2.3 Update .env with your credentials
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

#### 2.4 Install dependencies
```bash
npm install
```

#### 2.5 Start development server
```bash
npm run dev
```

Backend will be running at: **http://localhost:5000**

### 3. Setup Frontend

#### 3.1 Open new terminal and navigate to frontend
```bash
cd frontend
```

#### 3.2 Create .env file
```bash
cp .env.example .env
```

#### 3.3 Update .env (optional, default works for local)
```
VITE_API_URL=http://localhost:5000/api
```

#### 3.4 Install dependencies
```bash
npm install
```

#### 3.5 Start development server
```bash
npm run dev
```

Frontend will be running at: **http://localhost:5173**

## 🔐 Demo Credentials

Test the application using these credentials:

### Admin Account
- Email: `admin@hospital.com`
- Password: `password123`

### Doctor Account
- Email: `doctor@hospital.com`
- Password: `password123`

### Patient Account
- Email: `patient@hospital.com`
- Password: `password123`

**Note**: These are demo credentials. You can also create new accounts through the registration page.

## 📁 Project Structure

```
hospital_management_system/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   ├── User.js            # User schema with roles
│   │   ├── Doctor.js          # Doctor profile schema
│   │   ├── Patient.js         # Patient profile schema
│   │   └── Appointment.js     # Appointment schema
│   ├── controllers/
│   │   ├── authController.js  # Auth logic
│   │   ├── doctorController.js
│   │   ├── patientController.js
│   │   └── appointmentController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── doctorRoutes.js
│   │   ├── patientRoutes.js
│   │   └── appointmentRoutes.js
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   └── errorHandler.js    # Error handling
│   ├── utils/
│   │   └── validation.js      # Input validation (Joi)
│   ├── server.js              # Main server file
│   ├── package.json
│   ├── .env.example
│   └── render.yaml            # Render deployment config
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Common.jsx      # Reusable UI components
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx # Auth state management
    │   ├── hooks/
    │   │   └── useAuth.js      # Custom hooks
    │   ├── layouts/
    │   │   ├── Navbar.jsx      # Navigation bar
    │   │   └── MainLayout.jsx  # Main layout wrapper
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── DashboardPage.jsx
    │   │   ├── DoctorsPage.jsx
    │   │   ├── PatientsPage.jsx
    │   │   └── AppointmentsPage.jsx
    │   ├── services/
    │   │   ├── apiClient.js    # Axios instance with interceptors
    │   │   └── api.js          # API endpoints
    │   ├── App.jsx             # Main app component
    │   ├── main.jsx            # App entry point
    │   └── index.css           # Tailwind + custom styles
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vercel.json            # Vercel deployment config
    ├── package.json
    ├── .env.example
    └── .gitignore
```

## 🔑 Key Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin, Doctor, Patient)
- Protected routes
- Password hashing with bcryptjs
- Secure token storage in localStorage

### User Roles & Permissions

#### Admin
- View all doctors and patients
- View all appointments
- Manage system users
- Access dashboard analytics

#### Doctor
- View profile
- View assigned appointments
- Add prescriptions and notes
- Manage availability slots

#### Patient
- Register and manage profile
- Browse available doctors
- Book appointments
- View appointment history
- Track medical records

### Core Modules

1. **Authentication Module**
   - User registration (with role selection)
   - User login
   - JWT token generation
   - Profile retrieval

2. **Doctor Management**
   - List all doctors with specialization
   - Filter by specialty
   - View doctor ratings and experience
   - Doctor profile updates

3. **Patient Management**
   - List all patients (admin/doctor)
   - Patient profiles with medical history
   - Blood group tracking
   - Emergency contact management

4. **Appointment Booking**
   - Check doctor availability
   - Book time slots
   - View appointment history
   - Cancel appointments
   - Add prescription/notes (doctor)

## 🧪 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `PUT /api/doctors/profile` - Update doctor profile (protected)
- `GET /api/doctors/stats` - Get doctor statistics (admin)

### Patients
- `GET /api/patients` - Get all patients (admin/doctor)
- `GET /api/patients/:id` - Get patient by ID
- `PUT /api/patients/profile` - Update patient profile (protected)
- `GET /api/patients/stats` - Get patient statistics (admin)

### Appointments
- `POST /api/appointments` - Book appointment (patient)
- `GET /api/appointments` - Get all appointments (admin/doctor)
- `GET /api/appointments/:id` - Get appointment by ID
- `PUT /api/appointments/:id` - Update appointment (doctor/admin)
- `PUT /api/appointments/:id/cancel` - Cancel appointment
- `GET /api/appointments/stats` - Get appointment statistics (admin)

## 🌐 Deployment

### Deploy Backend to Render

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Create Render account** at https://render.com

3. **Create new Web Service**
   - Connect your GitHub repository
   - Select backend folder as root directory
   - Environment variables:
     ```
     MONGO_URI=mongodb+srv://...
     JWT_SECRET=your_secret_key
     FRONTEND_URL=https://your-frontend.vercel.app
     NODE_ENV=production
     ```

4. **Deploy**
   - Render will automatically deploy from git pushes

### Deploy Frontend to Vercel

1. **Create Vercel account** at https://vercel.com

2. **Import project**
   - Select your GitHub repository
   - Select frontend folder as root directory
   - Set environment variables:
     ```
     VITE_API_URL=https://your-backend.onrender.com/api
     ```

3. **Deploy**
   - Vercel will automatically build and deploy

## 🔒 Security Features

- ✅ Password hashing with bcryptjs (10 rounds)
- ✅ JWT authentication with expiration
- ✅ Role-based access control (RBAC)
- ✅ Input validation with Joi
- ✅ CORS configuration
- ✅ Protected API routes
- ✅ Error handling middleware
- ✅ Environment variables for sensitive data
- ✅ SQL injection prevention (using MongoDB)
- ✅ XSS protection via React

## 📝 Best Practices Implemented

- **Separation of Concerns**: Controllers, models, routes separated
- **DRY Principle**: Reusable components and utilities
- **Error Handling**: Centralized error handling middleware
- **Input Validation**: Joi schema validation on backend
- **Scalability**: Modular architecture for easy extension
- **Code Organization**: Clear folder structure
- **Clean Code**: Meaningful naming conventions
- **API Standards**: RESTful API design
- **State Management**: Context API for global state
- **Responsive Design**: Mobile-first Tailwind CSS
- **Loading States**: UI feedback for async operations
- **Error Messages**: User-friendly error displays

## 🎯 Next Steps (Future Enhancements)

### Optional Features to Add:
1. **Medical Records Module**
   - Document storage and management
   - Lab reports
   - Medical history timeline

2. **Prescription System**
   - Automated prescription generation
   - Prescription history
   - Medication reminders

3. **Notifications**
   - Email notifications
   - SMS alerts
   - In-app notifications

4. **Analytics Dashboard**
   - Charts and graphs
   - Appointment statistics
   - Revenue tracking

5. **Video Consultation**
   - Real-time video calls
   - Screen sharing
   - Call recording

6. **Mobile App**
   - React Native version
   - Offline functionality
   - Push notifications

## 🛠️ Troubleshooting

### Backend Issues

**Port already in use**
```bash
# Change PORT in .env or kill process
lsof -i :5000
kill -9 <PID>
```

**MongoDB connection error**
- Verify MONGO_URI is correct
- Check IP whitelist on MongoDB Atlas
- Ensure network is stable

**CORS errors**
- Update FRONTEND_URL in .env
- Verify frontend is on allowed origin

### Frontend Issues

**API not connecting**
- Verify VITE_API_URL is correct
- Check if backend is running
- Look for CORS errors in console

**Build errors**
- Clear node_modules and package-lock.json
- Reinstall: `npm install`
- Clear Vite cache: `npm run build`

## 📞 Support & Questions

For issues or questions:
1. Check the console for error messages
2. Review the .env configuration
3. Ensure all dependencies are installed
4. Verify backend and frontend are both running

## 📜 License

This project is open source and available under the MIT License.

---

**Happy Coding! 🎉**
