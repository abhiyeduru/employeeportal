# 📝 All Commands Reference

## 🚀 Getting Started

### First Time Setup

```bash
# Install all dependencies
npm install
cd client && npm install && cd ..

# Create environment file
cp server/.env.example server/.env

# Seed database with demo users
npm run seed

# Start the application
npm run dev
```

### Quick Start (One Command)

**macOS/Linux:**
```bash
chmod +x start.sh && ./start.sh
```

**Windows:**
```bash
start.bat
```

## 🎮 Running the App

### Development Mode (Both Frontend & Backend)

```bash
npm run dev
```

This starts:
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:3000`

### Backend Only

```bash
npm run server
```

Runs on `http://localhost:5000`

### Frontend Only

```bash
cd client && npm start
```

Runs on `http://localhost:3000`

### Production Build

```bash
npm run build
```

Creates optimized build in `client/build/`

## 🗄️ Database

### Seed Database (Create Demo Users)

```bash
npm run seed
```

Creates:
- Admin user
- 5 team members (one for each role)

### Reset Database

```bash
# Delete all data from Firestore
# Go to Firebase Console → Firestore → Delete all documents
```

## 📦 Dependencies

### Install All Dependencies

```bash
npm install
cd client && npm install && cd ..
```

### Install Specific Package

```bash
# In root directory
npm install package-name

# In client directory
cd client && npm install package-name && cd ..
```

### Update Dependencies

```bash
npm update
cd client && npm update && cd ..
```

## 🧹 Cleanup

### Remove Node Modules

```bash
rm -rf node_modules client/node_modules
```

### Clear npm Cache

```bash
npm cache clean --force
```

### Full Reset

```bash
# Remove everything
rm -rf node_modules client/node_modules
rm -rf client/build
rm package-lock.json client/package-lock.json

# Reinstall
npm install
cd client && npm install && cd ..

# Seed database
npm run seed

# Start
npm run dev
```

## 🔧 Troubleshooting Commands

### Check Node Version

```bash
node --version
npm --version
```

### Check Port Usage

```bash
# macOS/Linux - Check port 5000
lsof -i :5000

# Windows - Check port 5000
netstat -ano | findstr :5000
```

### Kill Process on Port

```bash
# macOS/Linux - Kill port 5000
lsof -ti:5000 | xargs kill -9

# Windows - Kill port 5000
taskkill /PID <PID> /F
```

### View Backend Logs

```bash
# Terminal where backend is running
# Logs appear automatically
```

### View Frontend Logs

```bash
# Open browser DevTools
# Press F12 or Cmd+Option+I
# Go to Console tab
```

### Test Backend Connection

```bash
# Check if backend is running
curl http://localhost:5000/health

# Should return: {"status":"Server running"}
```

## 🌐 API Testing

### Test Login Endpoint

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@mentneo.com","password":"password"}'
```

### Test Admin Dashboard

```bash
curl -X GET http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Test Get Employees

```bash
curl -X GET http://localhost:5000/api/admin/employees \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 📁 File Management

### View Project Structure

```bash
# macOS/Linux
tree -L 2

# Windows
tree /F
```

### List Files

```bash
# macOS/Linux
ls -la

# Windows
dir
```

### Create Directories

```bash
mkdir -p server/routes
mkdir -p client/src/pages
```

## 🔐 Environment Variables

### View Current .env

```bash
cat server/.env
```

### Edit .env

```bash
# macOS/Linux
nano server/.env

# Windows
notepad server\.env
```

### Create .env from Example

```bash
cp server/.env.example server/.env
```

## 📊 Database Commands

### View Firestore Data

1. Go to Firebase Console
2. Select your project
3. Go to Firestore Database
4. Browse collections

### Export Data

```bash
# Use Firebase Console
# Firestore → Export Collections
```

### Import Data

```bash
# Use Firebase Console
# Firestore → Import Collections
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Heroku

```bash
npm install -g heroku
heroku login
heroku create your-app-name
git push heroku main
```

## 📝 Development

### Create New Component

```bash
# Create component file
touch client/src/components/MyComponent.js

# Create component CSS
touch client/src/components/MyComponent.css
```

### Create New Page

```bash
# Create page directory
mkdir -p client/src/pages/MyPage

# Create page file
touch client/src/pages/MyPage/index.js
touch client/src/pages/MyPage/style.css
```

### Create New API Route

```bash
# Create route file
touch server/routes/myroute.js
```

## 🧪 Testing

### Run Tests

```bash
cd client && npm test
```

### Run Tests with Coverage

```bash
cd client && npm test -- --coverage
```

## 📚 Documentation

### View README

```bash
cat README.md
```

### View Setup Guide

```bash
cat SETUP.md
```

### View Quick Start

```bash
cat QUICKSTART.md
```

### View Admin Guide

```bash
cat ADMIN_GUIDE.md
```

## 🎯 Common Workflows

### Complete Setup & Run

```bash
npm install && cd client && npm install && cd .. && npm run seed && npm run dev
```

### Reset & Start Fresh

```bash
rm -rf node_modules client/node_modules && npm install && cd client && npm install && cd .. && npm run seed && npm run dev
```

### Just Run (After Setup)

```bash
npm run dev
```

### Backend Only Development

```bash
npm run server
```

### Frontend Only Development

```bash
cd client && npm start
```

## 🆘 Emergency Commands

### Kill All Node Processes

```bash
# macOS/Linux
killall node

# Windows
taskkill /F /IM node.exe
```

### Clear Everything & Start Over

```bash
rm -rf node_modules client/node_modules package-lock.json client/package-lock.json
npm install
cd client && npm install && cd ..
npm run seed
npm run dev
```

### Check System Status

```bash
# Node version
node -v

# npm version
npm -v

# Check ports
lsof -i :3000
lsof -i :5000
```

---

**Save this file for quick reference! 📌**
