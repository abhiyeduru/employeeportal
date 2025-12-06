# ⚡ Quick Start Guide

## 🎯 Get Running in 2 Minutes

### Option 1: Automated Setup (Recommended)

**On macOS/Linux:**
```bash
chmod +x start.sh
./start.sh
```

**On Windows:**
```bash
start.bat
```

This will:
1. ✅ Install all dependencies
2. ✅ Create `.env` file
3. ✅ Seed database with demo users
4. ✅ Start both backend and frontend

### Option 2: Manual Setup

```bash
# 1. Install dependencies
npm install
cd client && npm install && cd ..

# 2. Seed database
npm run seed

# 3. Start the app
npm run dev
```

## 🔐 Login Credentials

After setup, open `http://localhost:3000` and login:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@mentneo.com | password |
| Admissions | raj@mentneo.com | password |
| Content | priya@mentneo.com | password |
| Marketing | amit@mentneo.com | password |
| Projects | neha@mentneo.com | password |
| Social Media | vikram@mentneo.com | password |

## 🎮 What to Try First

### As Admin:
1. Login with admin credentials
2. Click "+ Add Employee" to create new team members
3. View dashboard stats
4. Check activity logs

### As Team Member:
1. Login with team credentials
2. Access your team's dashboard
3. Upload content or create records
4. View your team's stats

## 📍 URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/health

## 🆘 Troubleshooting

### "Port 5000 already in use"
```bash
# Kill the process
lsof -ti:5000 | xargs kill -9
```

### "Cannot find module"
```bash
# Reinstall dependencies
rm -rf node_modules client/node_modules
npm install && cd client && npm install && cd ..
```

### "Firebase connection error"
- Check internet connection
- Verify `.env` file has correct Firebase URL
- Check Firebase project is active

### "Login fails"
- Make sure you ran `npm run seed`
- Check backend is running on port 5000
- Try clearing browser cache

## 📚 Project Structure

```
mentneo-employee-portal/
├── server/
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth middleware
│   ├── index.js         # Server entry
│   ├── seed.js          # Database seeding
│   └── .env             # Environment variables
├── client/
│   ├── src/
│   │   ├── pages/       # Team dashboards
│   │   ├── components/  # Reusable components
│   │   ├── App.js       # Main app
│   │   └── firebase.js  # Firebase config
│   └── public/
├── package.json
├── SETUP.md             # Detailed setup
└── README.md            # Full documentation
```

## 🚀 Next Steps

1. **Create more employees** - Use admin panel
2. **Upload content** - Try each team's features
3. **Customize** - Update colors, add features
4. **Deploy** - Push to production

## 💡 Tips

- All passwords are "password" for demo users
- Use admin account to manage everything
- Each role has different features
- Check browser console for errors
- Backend logs show in terminal

## 📞 Support

If something doesn't work:
1. Check terminal for error messages
2. Verify all dependencies installed
3. Ensure ports 3000 and 5000 are free
4. Check `.env` file configuration
5. Try restarting the app

---

**You're all set! Happy coding! 🎉**
