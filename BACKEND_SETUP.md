# Backend Setup Instructions

## Prerequisites
- Node.js v16+ installed
- MongoDB Atlas account (see MONGODB_SETUP.md)

## Quick Setup (5 minutes)

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Create .env File
```bash
cp .env.example .env
```

### 3. Configure Environment Variables
Edit `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://hospital_admin:PASSWORD@cluster.mongodb.net/hospital_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

Replace:
- `PASSWORD` with your MongoDB password
- `JWT_SECRET` with a strong random string

### 4. Start Development Server
```bash
npm run dev
```

Expected output:
```
Server running in development mode on port 5000
MongoDB Connected: cluster.mongodb.net
```

## Available Scripts

```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Run tests (placeholder)
npm test

# Build (placeholder)
npm run build
```

## API Testing

### Test with cURL
```bash
# Health check
curl http://localhost:5000/api/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "1234567890",
    "role": "patient"
  }'
```

### Test with Postman
1. Download Postman: https://www.postman.com
2. Import endpoints:
   - POST `/api/auth/register`
   - POST `/api/auth/login`
   - GET `/api/doctors`
   - POST `/api/appointments`

## Folder Structure

```
backend/
├── config/db.js              # MongoDB setup
├── models/                   # Data schemas
│   ├── User.js
│   ├── Doctor.js
│   ├── Patient.js
│   └── Appointment.js
├── controllers/              # Business logic
│   ├── authController.js
│   ├── doctorController.js
│   ├── patientController.js
│   └── appointmentController.js
├── routes/                   # API endpoints
│   ├── authRoutes.js
│   ├── doctorRoutes.js
│   ├── patientRoutes.js
│   └── appointmentRoutes.js
├── middleware/               # Custom middleware
│   ├── auth.js              # JWT verification
│   └── errorHandler.js
├── utils/                    # Helper functions
│   └── validation.js         # Input validation
├── server.js                 # Main server file
├── package.json
├── .env.example
├── .env                      # (Create from .env.example)
└── render.yaml               # Render deployment
```

## Common Issues & Solutions

### Issue: MongoDB Connection Error
```
Error connecting to MongoDB: MongoServerError
```
**Solution:**
1. Check MONGO_URI in .env is correct
2. Verify password doesn't have special chars that need URL encoding
3. Check IP whitelist on MongoDB Atlas (should be 0.0.0.0/0 for dev)

### Issue: Port 5000 Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

Or change PORT in .env:
```env
PORT=5001
```

### Issue: CORS Error from Frontend
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
Ensure `FRONTEND_URL` in .env matches your frontend URL:
```env
FRONTEND_URL=http://localhost:5173
```

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment type | development/production |
| MONGO_URI | MongoDB connection | mongodb+srv://... |
| JWT_SECRET | JWT signing secret | random_string_here |
| JWT_EXPIRE | Token expiration | 7d |
| FRONTEND_URL | Frontend origin for CORS | http://localhost:5173 |

## Production Checklist

Before deploying to Render:
- [ ] Change NODE_ENV to "production"
- [ ] Use strong JWT_SECRET (min 32 chars)
- [ ] Verify MONGO_URI is correct
- [ ] Update FRONTEND_URL to production domain
- [ ] Test all endpoints
- [ ] Enable HTTPS (auto on Render)
- [ ] Add custom domain
- [ ] Setup monitoring

## Next: Setup Frontend
See: [FRONTEND_SETUP.md](FRONTEND_SETUP.md)

---

**Backend setup complete! ✅**
