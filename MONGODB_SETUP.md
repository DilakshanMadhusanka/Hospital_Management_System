# MongoDB Atlas Setup Guide

## Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Sign Up Free"
3. Create account with email/Google/GitHub

## Step 2: Create Free Cluster
1. Click "Create Deployment"
2. Select "M0 Free" tier
3. Select your preferred region (closest to you)
4. Click "Create Cluster" (this takes 1-2 minutes)

## Step 3: Create Database User
1. In left sidebar, click "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter username: `hospital_admin`
5. Enter password: (generate secure password)
6. Click "Add User"

**⚠️ SAVE THIS PASSWORD SECURELY!**

## Step 4: Configure Network Access
1. In left sidebar, click "Network Access"
2. Click "Add IP Address"
3. For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
4. For production: Add your specific IP address
5. Click "Confirm"

## Step 5: Get Connection String
1. Click "Database" > "Clusters"
2. Click "Connect" on your cluster
3. Select "Drivers"
4. Copy connection string
5. Replace `<password>` with your database user password
6. Replace `myFirstDatabase` with `hospital_db`

Example:
```
mongodb+srv://hospital_admin:PASSWORD@cluster.mongodb.net/hospital_db?retryWrites=true&w=majority
```

## Step 6: Update .env
Paste the connection string in your backend `.env`:
```
MONGO_URI=mongodb+srv://hospital_admin:PASSWORD@cluster.mongodb.net/hospital_db
```

## Verify Connection
```bash
cd backend
npm run dev
```

You should see: `MongoDB Connected: cluster.mongodb.net`

---

**Congratulations! 🎉 MongoDB is now connected to your Hospital Management System!**
