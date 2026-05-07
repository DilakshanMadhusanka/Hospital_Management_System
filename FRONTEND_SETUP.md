# Frontend Setup Instructions

## Prerequisites
- Node.js v16+ installed
- Backend running on http://localhost:5000

## Quick Setup (5 minutes)

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Create .env File
```bash
cp .env.example .env
```

### 3. Configure Environment Variables
Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

For production (Vercel):
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

### 4. Start Development Server
```bash
npm run dev
```

Expected output:
```
Local:   http://localhost:5173/
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint code (placeholder)
npm run lint
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Common.jsx        # UI components (Button, Input, etc.)
│   │   └── ProtectedRoute.jsx # Auth guard
│   ├── context/
│   │   └── AuthContext.jsx   # Global auth state
│   ├── hooks/
│   │   └── useAuth.js        # Custom auth hook
│   ├── layouts/
│   │   ├── Navbar.jsx        # Top navigation
│   │   └── MainLayout.jsx    # Page wrapper
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── DoctorsPage.jsx
│   │   ├── PatientsPage.jsx
│   │   └── AppointmentsPage.jsx
│   ├── services/
│   │   ├── apiClient.js      # Axios setup
│   │   └── api.js            # API calls
│   ├── App.jsx               # Main app
│   ├── main.jsx              # Entry point
│   └── index.css             # Tailwind styles
├── index.html                # HTML template
├── vite.config.js            # Vite config
├── tailwind.config.js        # Tailwind config
├── package.json
├── .env.example
└── vercel.json               # Vercel deployment
```

## Features & Pages

### Authentication
- **Login Page** (`/login`)
  - Email/password authentication
  - JWT token storage
  - Demo credentials display

- **Register Page** (`/register`)
  - New user registration
  - Role selection (Patient/Doctor)
  - Profile creation

### Dashboards
- **Dashboard** (`/dashboard`)
  - Role-based content
  - Admin: Statistics & analytics
  - Doctor: Upcoming appointments
  - Patient: Quick links to features

### Main Features
- **Doctors** (`/doctors`)
  - Browse all doctors
  - Filter by specialization
  - View ratings and experience
  - Book appointments

- **Patients** (`/patients`)
  - View all patients (admin/doctor)
  - Medical history
  - Blood group tracking

- **Appointments** (`/appointments`)
  - View upcoming appointments
  - Book new appointments
  - Update appointment status
  - Add prescription/notes

## Component System

### Reusable Components
All common components in `src/components/Common.jsx`:
- `Button` - Styled button with variants
- `Input` - Text input with validation
- `Select` - Dropdown selector
- `Card` - Container component
- `Alert` - Toast notifications
- `LoadingSpinner` - Loading indicator
- `EmptyState` - Empty data placeholder

Example usage:
```jsx
import { Button, Input, Card } from '../components/Common';

<Card>
  <Input label="Email" type="email" />
  <Button variant="primary">Submit</Button>
</Card>
```

## Styling

### Tailwind CSS
All styling uses Tailwind CSS utility classes.

Color scheme:
- Primary: `#0f172a` (dark navy)
- Secondary: `#1e293b` (slate gray)
- Accent: `#3b82f6` (blue)
- Success: `#10b981` (green)
- Danger: `#ef4444` (red)
- Warning: `#f59e0b` (amber)

### Custom CSS
Additional styles in `src/index.css`:
- Animations (fadeIn, slideIn)
- Scrollbar styling
- Font setup

## API Integration

### Setup (Auto-configured)
The axios client automatically:
- Sets base URL from VITE_API_URL
- Adds JWT token to requests
- Redirects to login on 401
- Handles errors gracefully

### Making API Calls
```jsx
import { doctorService } from '../services/api';

const doctors = await doctorService.getAllDoctors();
const doctor = await doctorService.getDoctorById(id);
```

### Available Services
- `authService.login()` - User login
- `authService.register()` - User registration
- `doctorService.getAllDoctors()` - List doctors
- `patientService.getAllPatients()` - List patients
- `appointmentService.bookAppointment()` - Book appointment

## Authentication

### Context-based State Management
```jsx
import { useAuth } from '../hooks/useAuth';

const MyComponent = () => {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  return (
    // Component JSX
  );
};
```

### Protected Routes
```jsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  }
/>
```

## Development Tips

### Hot Reload
Changes are automatically reloaded in browser.

### Browser DevTools
- React DevTools extension helpful for debugging
- Check Network tab for API calls
- Console for error messages

### Debugging
```jsx
// Add to component
console.log('Debug info:', user);
console.log('API response:', response);
```

## Building for Production

### 1. Build
```bash
npm run build
```
Creates optimized `dist/` folder.

### 2. Preview
```bash
npm run preview
```
Test production build locally.

### 3. Deploy
See: [DEPLOYMENT.md](DEPLOYMENT.md)

## Common Issues & Solutions

### Issue: API Not Responding
```
Failed to fetch from http://localhost:5000/api
```
**Solution:**
1. Check backend is running: `npm run dev` in backend folder
2. Verify VITE_API_URL in .env
3. Check browser console for exact error

### Issue: Token Not Persisting
```
Login works but logout on page refresh
```
**Solution:**
Token is stored in localStorage automatically. Check:
1. localStorage not cleared by browser
2. Private browsing might clear storage

### Issue: Build Fails
```
Module not found error
```
**Solution:**
```bash
# Clear and reinstall
rm -rf node_modules
npm install
npm run build
```

### Issue: Port 5173 Already in Use
```
EADDRINUSE: address already in use
```
**Solution:**
Vite will automatically use next available port (5174, 5175, etc.)

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_URL | Backend API URL | http://localhost:5000/api |

## Performance

### Optimizations Included
- Code splitting by Vite
- Tailwind CSS purging
- React optimization
- Image optimization ready
- Lazy loading ready

### Further Optimization (Optional)
1. Add image compression
2. Implement pagination
3. Add React.memo for components
4. Use useMemo/useCallback for expensive operations

## Testing

### Manual Testing Checklist
- [ ] Login with demo credentials
- [ ] Register new account
- [ ] Navigate all pages
- [ ] Test responsive design (mobile)
- [ ] Test API error handling
- [ ] Test logout functionality

## Deployment to Vercel

1. Push code to GitHub
2. Go to https://vercel.com
3. Import repository
4. Set environment variable: `VITE_API_URL`
5. Deploy

See: [DEPLOYMENT.md](DEPLOYMENT.md) for detailed steps

---

**Frontend setup complete! ✅**

Next: Start both servers and test the application!
