# Quick Start Guide - 10 Minutes

## TL;DR Setup

### Terminal 1: Backend
```bash
cd hospital_management_system/backend
cp .env.example .env
# Edit .env - Add your MongoDB URI
npm install
npm run dev
# Should see: Server running... MongoDB Connected...
```

### Terminal 2: Frontend
```bash
cd hospital_management_system/frontend
cp .env.example .env
npm install
npm run dev
# Should see: Local: http://localhost:5173/
```

### Browser
```
Open: http://localhost:5173/
Login: patient@hospital.com / password123
```

---

## Project Structure at a Glance

```
📁 hospital_management_system/
├── 📁 backend/
│   ├── 📁 models/         (Database schemas)
│   ├── 📁 controllers/    (Business logic)
│   ├── 📁 routes/         (API endpoints)
│   ├── 📁 middleware/     (Auth, Error handling)
│   ├── 📄 server.js       (Main server)
│   └── 📄 .env
│
├── 📁 frontend/
│   ├── 📁 src/
│   │   ├── 📁 pages/      (Page components)
│   │   ├── 📁 components/ (Reusable UI)
│   │   ├── 📁 services/   (API calls)
│   │   ├── 📁 context/    (State management)
│   │   ├── 📄 App.jsx
│   │   └── 📄 main.jsx
│   └── 📄 .env
│
├── 📄 README.md           (Full documentation)
├── 📄 BACKEND_SETUP.md    (Backend guide)
├── 📄 FRONTEND_SETUP.md   (Frontend guide)
├── 📄 DEPLOYMENT.md       (Deploy to production)
└── 📄 MONGODB_SETUP.md    (Database setup)
```

---

## Features Checklist

### ✅ Completed
- [x] User Authentication (JWT)
- [x] Role-based Access Control (Admin, Doctor, Patient)
- [x] Doctor Management
- [x] Patient Management
- [x] Appointment Booking System
- [x] Role-based Dashboards
- [x] Responsive Design (Tailwind CSS)
- [x] API Integration
- [x] Input Validation
- [x] Error Handling
- [x] Production-ready Code Structure
- [x] Deployment Configurations

### 🎯 Next Level (Optional)
- [ ] Medical Records Upload
- [ ] Prescription System
- [ ] Email Notifications
- [ ] Video Consultations
- [ ] Mobile App

---

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hospital.com | password123 |
| Doctor | doctor@hospital.com | password123 |
| Patient | patient@hospital.com | password123 |

---

## Key Routes

### API Endpoints
```
POST   /api/auth/register      - Register user
POST   /api/auth/login         - Login user
GET    /api/doctors            - List all doctors
POST   /api/appointments       - Book appointment
GET    /api/appointments       - View appointments
```

### Frontend Pages
```
/login                 - Login page
/register              - Register page
/dashboard             - Main dashboard
/doctors               - Browse doctors
/patients              - Patient list
/appointments          - Appointments manager
```

---

## Common Commands

### Backend
```bash
npm run dev            # Start development server
npm start              # Start production server
npm test               # Run tests
```

### Frontend
```bash
npm run dev            # Start dev server
npm run build          # Build for production
npm run preview        # Preview build
```

### Database
```bash
# MongoDB Atlas Web Interface
# No CLI needed - Use MongoDB Atlas dashboard
# https://cloud.mongodb.com
```

---

## Troubleshooting

### ❌ MongoDB Connection Failed
```
❌ Error connecting to MongoDB
```
**Fix:**
1. Go to MongoDB Atlas
2. Check IP whitelist (allow 0.0.0.0/0)
3. Verify password in connection string
4. Update MONGO_URI in backend/.env

### ❌ Backend Not Responding
```
❌ Cannot connect to localhost:5000
```
**Fix:**
1. Check `npm run dev` is running in backend folder
2. Verify PORT=5000 in .env
3. Check for port conflicts: `lsof -i :5000`

### ❌ Frontend Not Loading
```
❌ Cannot GET /api/doctors
```
**Fix:**
1. Check backend is running
2. Verify VITE_API_URL in frontend/.env
3. Check browser console for exact error

### ❌ Login Not Working
```
❌ Invalid email or password
```
**Fix:**
1. Use demo credentials provided above
2. Or register new account from signup page
3. Check backend logs for details

---

## File Locations

### Important Files to Edit

1. **Backend Configuration**
   - `backend/.env` - Database & JWT secrets

2. **Frontend Configuration**
   - `frontend/.env` - API URL

3. **API Routes**
   - `backend/routes/` - All endpoints

4. **Frontend Pages**
   - `frontend/src/pages/` - Page components

---

## Performance Tips

### Backend
- Keep-alive is implemented
- Database queries are indexed
- CORS is configured properly

### Frontend
- Tailwind is optimized
- Code splitting by Vite
- Lazy loading ready

---

## Security Checklist

- [x] Passwords hashed (bcryptjs)
- [x] JWT authentication
- [x] CORS configured
- [x] Input validation
- [x] Protected routes
- [x] Error handling
- [x] Environment variables secure

---

## Production Checklist

Before deploying:
- [ ] Change NODE_ENV to 'production'
- [ ] Generate strong JWT_SECRET
- [ ] Update FRONTEND_URL to production domain
- [ ] Update MONGO_URI to production DB
- [ ] Test all features locally
- [ ] Push code to GitHub
- [ ] Deploy to Render (backend)
- [ ] Deploy to Vercel (frontend)

---

## Help & Support

### Documentation Files
- **README.md** - Full project overview
- **BACKEND_SETUP.md** - Backend detailed guide
- **FRONTEND_SETUP.md** - Frontend detailed guide
- **DEPLOYMENT.md** - Production deployment
- **MONGODB_SETUP.md** - Database configuration

### External Resources
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Atlas Docs](https://docs.mongodb.com/atlas)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Render Deployment](https://render.com/docs)
- [Vercel Deployment](https://vercel.com/docs)

---

## Next Steps

1. ✅ **Setup Backend**
   ```bash
   cd backend && npm install && npm run dev
   ```

2. ✅ **Setup Frontend**
   ```bash
   cd frontend && npm install && npm run dev
   ```

3. ✅ **Test Application**
   - Open http://localhost:5173
   - Login with demo credentials

4. ✅ **Customize**
   - Add your hospital name
   - Customize colors in tailwind.config.js
   - Add more features

5. ✅ **Deploy**
   - Follow DEPLOYMENT.md
   - Deploy to Render + Vercel

---

**You're all set! Happy coding! 🚀**
