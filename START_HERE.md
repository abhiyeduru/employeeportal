# 🎯 START HERE - Mentneo Employee Portal

## ⚡ Quick Start (2 Minutes)

### Step 1: Run Setup Script

**macOS/Linux:**
```bash
chmod +x start.sh
./start.sh
```

**Windows:**
```bash
start.bat
```

### Step 2: Open Browser

Go to: `http://localhost:3000`

### Step 3: Login

```
Email: admin@mentneo.com
Password: password
```

**That's it! You're in! 🎉**

---

## 📚 What's Included

### ✅ Complete Employee Portal with 6 Roles:

1. **Admin** - Manage everything
2. **Admissions Team** - Manage students & calls
3. **Content Team** - Upload content
4. **Marketing Team** - Create campaigns
5. **Projects Team** - Manage projects
6. **Social Media Team** - Upload reels & posters

### ✅ Features:

- Role-based access control
- Real-time dashboards
- Employee management
- Activity tracking
- Modern UI with animations
- Fully responsive design
- Firebase integration
- JWT authentication

---

## 🎮 What to Do First

### As Admin:

1. **Login** with admin@mentneo.com / password
2. **Create Employees** - Click "+ Add Employee"
3. **View Dashboard** - See real-time stats
4. **Manage Team** - Add/remove employees

### Create Sample Employees:

```
1. Admissions Lead
   Name: Raj Kumar
   Email: raj@mentneo.com
   Role: admissions

2. Content Lead
   Name: Priya Singh
   Email: priya@mentneo.com
   Role: content

3. Marketing Lead
   Name: Amit Patel
   Email: amit@mentneo.com
   Role: marketing

4. Projects Lead
   Name: Neha Sharma
   Email: neha@mentneo.com
   Role: projects

5. Social Media Lead
   Name: Vikram Desai
   Email: vikram@mentneo.com
   Role: social-media
```

### Then Login as Each Role:

- Try each team's dashboard
- Explore their features
- Create sample data

---

## 📍 Important URLs

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | Frontend (React App) |
| http://localhost:5000 | Backend (API Server) |
| http://localhost:5000/health | API Health Check |

---

## 🔐 All Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@mentneo.com | password |
| Admissions | raj@mentneo.com | password |
| Content | priya@mentneo.com | password |
| Marketing | amit@mentneo.com | password |
| Projects | neha@mentneo.com | password |
| Social Media | vikram@mentneo.com | password |

---

## 📖 Documentation

| File | Purpose |
|------|---------|
| **QUICKSTART.md** | 2-minute setup guide |
| **SETUP.md** | Detailed setup instructions |
| **ADMIN_GUIDE.md** | How to use admin features |
| **COMMANDS.md** | All CLI commands |
| **README.md** | Full documentation |

---

## 🆘 Troubleshooting

### "Port already in use"
```bash
lsof -ti:5000 | xargs kill -9
```

### "Cannot find module"
```bash
npm install && cd client && npm install && cd ..
```

### "Login fails"
```bash
npm run seed
```

### "Backend not responding"
- Check terminal for errors
- Verify port 5000 is free
- Restart with `npm run dev`

---

## 🚀 Next Steps

1. ✅ Run the app
2. ✅ Login as admin
3. ✅ Create team members
4. ✅ Explore each dashboard
5. ✅ Try all features
6. ✅ Customize as needed

---

## 💡 Pro Tips

- All demo passwords are "password"
- Use admin account to manage everything
- Each role has different features
- Check browser console for errors
- Backend logs show in terminal
- Firebase auto-saves everything

---

## 📞 Need Help?

1. Check the error message
2. Read SETUP.md or ADMIN_GUIDE.md
3. Review COMMANDS.md for CLI help
4. Check browser console (F12)
5. Check terminal for backend errors

---

## 🎯 Project Structure

```
mentneo-employee-portal/
├── server/              # Node.js backend
│   ├── routes/         # API endpoints
│   ├── middleware/     # Auth & validation
│   ├── index.js        # Server entry
│   └── seed.js         # Demo data
├── client/             # React frontend
│   ├── src/
│   │   ├── pages/      # Team dashboards
│   │   ├── components/ # Reusable UI
│   │   └── App.js      # Main app
│   └── public/
├── QUICKSTART.md       # Quick setup
├── SETUP.md            # Detailed setup
├── ADMIN_GUIDE.md      # Admin features
├── COMMANDS.md         # CLI commands
└── README.md           # Full docs
```

---

## ✨ Features by Role

### Admin
- Create/delete employees
- View all activity
- System-wide stats
- Employee management

### Admissions
- Manage students
- Track calls
- Handle payments
- Daily reports

### Content
- Upload content
- Manage files
- Daily reports
- Track uploads

### Marketing
- Create campaigns
- Track spending
- Monitor leads
- Analytics

### Projects
- Create projects
- Upload agreements
- Record payments
- Track earnings

### Social Media
- Upload reels/shorts
- Upload posters
- Track performance
- Multi-platform support

---

## 🎨 Tech Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express
- **Database**: Firebase Firestore
- **Auth**: JWT + bcrypt
- **UI**: Custom CSS with animations

---

## 🚀 Ready to Go!

You have everything you need. Just run:

```bash
./start.sh    # macOS/Linux
# or
start.bat     # Windows
```

Then open `http://localhost:3000` and start exploring!

**Happy coding! 🎉**

---

**Questions? Check the docs or review the code. Everything is well-commented!**
