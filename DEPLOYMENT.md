# Deployment Guide

This guide covers deploying your Hospital Management System to production.

## Deployment Architecture

```
┌─────────────────┐         ┌──────────────────┐
│  Frontend App   │         │  Backend API     │
│    (Vercel)     │◄───────►│   (Render)       │
│  React + Vite   │  HTTPS  │ Node + Express   │
└─────────────────┘         └──────────────────┘
        │                            │
        │                            │
        └──────────────┬─────────────┘
                       │
                    ┌──────────┐
                    │ MongoDB  │
                    │  Atlas   │
                    └──────────┘
```

## Prerequisites

- GitHub account with repository
- Render account (https://render.com) - Free tier
- Vercel account (https://vercel.com) - Free tier
- MongoDB Atlas account (https://mongodb.com/cloud/atlas) - Free tier
- Custom domain (optional)

## Phase 1: Prepare Code

### 1.1 Create Git Repository
```bash
cd hospital_management_system
git init
git add .
git commit -m "Initial commit - Hospital Management System"
```

### 1.2 Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/hospital_management_system.git
git branch -M main
git push -u origin main
```

### 1.3 Update Environment Files

**Backend (.env)**
```env
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital_db
JWT_SECRET=generate_strong_random_string_min_32_chars
JWT_EXPIRE=7d
FRONTEND_URL=https://your-frontend-domain.vercel.app
```

**Frontend (.env)**
```env
VITE_API_URL=https://your-backend-domain.onrender.com/api
```

## Phase 2: Deploy Backend to Render

### Step 1: Create Render Account
1. Go to https://render.com
2. Sign up with GitHub
3. Authorize GitHub access

### Step 2: Create New Web Service
1. Click "New +" button
2. Select "Web Service"
3. Connect GitHub account
4. Select repository: `hospital_management_system`

### Step 3: Configure Service
1. **Name**: `hospital-management-api`
2. **Runtime**: `Node`
3. **Build Command**: `npm install`
4. **Start Command**: `npm start`
5. **Root Directory**: `backend`

### Step 4: Set Environment Variables
Click "Advanced" and add:
```
MONGO_URI=mongodb+srv://hospital_admin:PASSWORD@cluster.mongodb.net/hospital_db
JWT_SECRET=your_strong_random_string_here_minimum_32_characters
JWT_EXPIRE=7d
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.vercel.app
```

### Step 5: Deploy
1. Click "Create Web Service"
2. Render will deploy automatically
3. Get your backend URL (e.g., `https://hospital-management-api.onrender.com`)

**Note:** First deployment takes 5-10 minutes. Free tier may have 15-minute startup time.

### Step 6: Verify Deployment
```bash
curl https://hospital-management-api.onrender.com/api/health
```

Should return:
```json
{"success": true, "message": "Server is running"}
```

## Phase 3: Deploy Frontend to Vercel

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Sign up with GitHub
3. Authorize GitHub access

### Step 2: Import Project
1. Click "Add New..."
2. Select "Project"
3. Import GitHub repository
4. Select `hospital_management_system`

### Step 3: Configure Project
1. **Framework Preset**: `Vite`
2. **Root Directory**: `frontend`
3. **Build Command**: `npm run build`
4. **Output Directory**: `dist`

### Step 4: Add Environment Variables
In "Environment Variables":
```
Name: VITE_API_URL
Value: https://hospital-management-api.onrender.com/api
```

### Step 5: Deploy
1. Click "Deploy"
2. Vercel builds and deploys automatically
3. Get your frontend URL (e.g., `https://hospital-management.vercel.app`)

### Step 6: Update Backend
Go back to Render dashboard:
1. Select your backend service
2. Go to "Environment"
3. Update `FRONTEND_URL` to your Vercel domain
4. Click "Save Changes" (auto-redeploys)

## Phase 4: Post-Deployment

### 1. Update DNS (Optional)
If using custom domain:

**For Vercel Frontend:**
1. Go to Project Settings
2. Domains section
3. Add your domain
4. Follow DNS instructions

**For Render Backend:**
1. Go to Web Service Settings
2. Custom Domain section
3. Add subdomain (e.g., `api.yourdomain.com`)
4. Follow CNAME instructions

### 2. Test Production
```bash
# Test backend
curl https://hospital-management-api.onrender.com/api/health

# Test frontend
Visit: https://hospital-management.vercel.app
```

### 3. Verify Connectivity
1. Open frontend in browser
2. Try to login
3. Check Network tab - API calls should work
4. Try booking an appointment

### 4. Set Up Monitoring (Optional)
**On Render:**
- Email notifications for failures
- Log monitoring
- Performance metrics

**On Vercel:**
- Real-time analytics
- Error tracking
- Performance insights

## Troubleshooting

### Backend Won't Deploy
**Error: Build failed**
- Check `npm install` works locally
- Verify all dependencies in package.json
- Check Node version compatibility

**Error: MongoDB connection failed**
- Verify MONGO_URI is correct
- Check IP whitelist on MongoDB Atlas (should include 0.0.0.0/0)
- Verify username/password don't have special chars

### Frontend Shows Blank Page
- Check browser console for errors
- Verify VITE_API_URL is correct
- Check API calls in Network tab
- Clear browser cache and reload

### API Not Responding from Frontend
- Verify backend service is running (check Render dashboard)
- Check VITE_API_URL in Vercel environment variables
- Verify CORS is configured correctly in backend
- Check FRONTEND_URL in backend .env

### CORS Errors
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
1. Ensure FRONTEND_URL in backend matches frontend domain
2. Verify CORS middleware in server.js is enabled
3. Restart backend service on Render

## Performance Optimization

### Backend Optimizations
- Render free tier: May have cold starts (15-30 sec first request)
- Solution: Upgrade to paid tier or add keeping-alive requests
- Database queries are optimized with indexes

### Frontend Optimizations
- Vercel provides CDN for global distribution
- Automatic code splitting with Vite
- Image optimization ready to add

## Security Checklist

- [x] JWT tokens configured
- [x] Password hashing enabled
- [x] CORS restricted to frontend domain
- [x] Environment variables not exposed
- [x] HTTPS enforced (auto on both services)
- [ ] Update JWT_SECRET to strong random value
- [ ] Enable HTTPS redirects if custom domain
- [ ] Add database backups
- [ ] Monitor logs for errors

## Upgrading Services (Optional)

### Render Pro Features
- Better performance
- Faster cold starts
- More deployment history
- Team collaboration

### Vercel Pro Features
- Larger builds
- Analytics insights
- Team collaboration
- Edge middleware

## Maintenance

### Regular Tasks
1. **Monitor logs** - Check for errors
2. **Update dependencies** - Keep packages current
3. **Backup database** - Set up MongoDB Atlas backups
4. **Review analytics** - Track user activity

### Updating Production
1. Make changes locally
2. Test thoroughly
3. Push to GitHub
4. Services auto-redeploy

### Rolling Back
- Render: Previous deployments available
- Vercel: Quick rollback to previous version
- Database: MongoDB Atlas backup (paid plans)

## Free Tier Limitations

### Render Free Tier
- Spins down after 15 minutes inactivity
- First request takes 15-30 seconds
- Limited compute resources
- No dedicated IP

**Solution:** 
- Upgrade to Starter plan ($7/month)
- Or use keep-alive service

### Vercel Free Tier
- No limitations for hobby projects
- Automatic deployment on push
- Analytics available

### MongoDB Atlas Free Tier
- 512MB storage
- No backup downloads
- Shared infrastructure

**Solution:**
- Upgrade cluster when needed
- Manage data carefully

## Costs Estimate

### Monthly Cost (Minimal Setup)
- Render Starter: $7
- Vercel: Free
- MongoDB Atlas: Free (512MB)
- **Total: ~$7/month**

### Cost Reduction Tips
- Use free tier services
- Optimize database queries
- Clean old data regularly
- Use CDN for static files

## Next Steps

1. Deploy backend to Render
2. Deploy frontend to Vercel
3. Test all features
4. Set up monitoring
5. Celebrate! 🎉

---

**Deployment complete! Your app is now live! 🚀**
