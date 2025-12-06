# ⚡ Admin Panel - Quick Start (5 Minutes)

## 🚀 Run the App

```bash
# Terminal 1: Install & Start
npm install && cd client && npm install && cd ..
npm run seed
npm run dev
```

**Wait for both servers to start:**
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

---

## 🔐 Login

Open: `http://localhost:3000`

```
Email: admin@mentneo.com
Password: password
```

Click **Login** ✅

---

## 🎯 You're Now in the Admin Dashboard!

### What You See:
- 📊 8 stat cards with real-time data
- 📈 Weekly activity charts
- 📋 Recent activity feed
- 🟢 System status (Online)

---

## 👥 Create Your First Employee

### Step 1: Go to Employees
Click **"👥 Employees"** in the sidebar

### Step 2: Click "+ Add Employee"
Button is in the top right

### Step 3: Fill the Form
```
Name: Raj Kumar
Email: raj@mentneo.com
Password: password123
Role: Admissions Team
```

### Step 4: Click "Create Employee"
✅ Success message appears!

### Step 5: See in Table
Scroll down to see Raj in the employee table

---

## 🔄 Create All 5 Team Leads

### 1. Admissions Lead
```
Name: Raj Kumar
Email: raj@mentneo.com
Role: Admissions Team
```

### 2. Content Lead
```
Name: Priya Singh
Email: priya@mentneo.com
Role: Content Team
```

### 3. Marketing Lead
```
Name: Amit Patel
Email: amit@mentneo.com
Role: Marketing Team
```

### 4. Projects Lead
```
Name: Neha Sharma
Email: neha@mentneo.com
Role: Projects Team
```

### 5. Social Media Lead
```
Name: Vikram Desai
Email: vikram@mentneo.com
Role: Social Media Team
```

---

## 🧪 Test Each Role

### Logout
Click your profile → **Logout**

### Login as Admissions
```
Email: raj@mentneo.com
Password: password123
```

See the **Admissions Dashboard** ✅

### Repeat for Other Roles
- priya@mentneo.com (Content)
- amit@mentneo.com (Marketing)
- neha@mentneo.com (Projects)
- vikram@mentneo.com (Social Media)

---

## 📊 Admin Dashboard Features

### Stat Cards (8 Total)
- 👥 Total Students
- 👨‍💼 Total Employees
- 📞 Calls Today
- 💰 Payments Today
- 📝 Content Uploads
- 📊 Marketing Spend
- 💼 Projects Revenue
- 🎬 Social Media Uploads

### Charts
- Weekly Activity Trend
- Team Performance

### Activity Feed
- Recent actions
- Timestamps
- Activity types

### Quick Stats
- Active Employees
- Teams Count
- System Status

---

## 🎨 Design Highlights

### Colors
- 🔵 Primary Blue: #2563EB
- 🟦 Dark Navy: #1E3A8A
- 🟪 Indigo: #4F46E5
- 🟢 Success: #22C55E
- 🟠 Warning: #F59E0B
- 🔴 Danger: #EF4444

### UI Elements
- Rounded cards (16px)
- Soft shadows
- Smooth animations
- Gradient sidebar
- Modern SaaS look

---

## 📱 Mobile View

### Collapse Sidebar
Click the **"←"** button in sidebar header

### Responsive Layout
- Single column on mobile
- Touch-friendly buttons
- Optimized spacing
- Mobile navigation

---

## 🔧 Sidebar Navigation

### Available Pages
1. 📊 **Dashboard** - Main overview
2. 👥 **Employees** - Manage team
3. 👨‍🎓 **Students** - Student data (Coming)
4. 📞 **Admissions** - Admissions monitoring (Coming)
5. 📝 **Content** - Content team monitoring (Coming)
6. 📊 **Marketing** - Marketing monitoring (Coming)
7. 💼 **Projects** - Projects monitoring (Coming)
8. 🎬 **Social Media** - Social media monitoring (Coming)
9. 📋 **Activity Logs** - System logs (Coming)
10. ⚙️ **Settings** - Admin settings (Coming)

---

## 🎯 Common Tasks

### Task 1: View All Employees
1. Click **"👥 Employees"**
2. See employee table
3. View name, email, role, status

### Task 2: Delete an Employee
1. Go to **Employees**
2. Find employee in table
3. Click **"🗑️"** button
4. Confirm deletion
5. Employee removed ✅

### Task 3: Filter by Role
1. Go to **Employees**
2. Click **"All Roles"** dropdown
3. Select a role
4. See filtered employees

### Task 4: Search Employees
1. Use search bar at top
2. Type employee name or email
3. Results appear instantly

### Task 5: Monitor Activity
1. See **Recent Activity** on dashboard
2. View activity type (call, payment, upload, login)
3. See timestamp
4. Check activity badge

---

## 🆘 Troubleshooting

### App Won't Start
```bash
# Kill port 5000
lsof -ti:5000 | xargs kill -9

# Try again
npm run dev
```

### Can't Login
```bash
# Reseed database
npm run seed

# Try login again
```

### Employee Creation Fails
- Check email is unique
- Verify all fields filled
- Check password strength
- Select a role

### Dashboard Not Loading
- Refresh page (F5)
- Check backend logs
- Verify Firebase connection
- Clear browser cache

---

## 📞 Quick Help

| Issue | Solution |
|-------|----------|
| Port in use | `lsof -ti:5000 \| xargs kill -9` |
| Module error | `npm install && cd client && npm install && cd ..` |
| Login fails | `npm run seed` |
| Blank page | Refresh browser, check console |
| Sidebar not working | Clear cache, hard refresh |

---

## 🎓 Pro Tips

1. **All demo passwords are "password"** - Change in production
2. **Use admin account to manage everything** - Don't share admin login
3. **Each role has different features** - Explore each dashboard
4. **Check browser console for errors** - Press F12
5. **Backend logs show in terminal** - Check for issues
6. **Firebase auto-saves everything** - No manual backups needed
7. **Responsive design works on mobile** - Try on phone
8. **Animations are smooth** - Enjoy the UX!

---

## 🚀 What's Next?

1. ✅ Explore the dashboard
2. ✅ Create all team members
3. ✅ Test each role
4. ✅ Monitor activities
5. ✅ Customize settings (coming)
6. ✅ Upload student data (coming)
7. ✅ Generate reports (coming)
8. ✅ Deploy to production (coming)

---

## 📊 Admin Capabilities

### You Can:
- ✅ Create/delete employees
- ✅ View all activities
- ✅ Monitor team performance
- ✅ Check system stats
- ✅ Manage settings
- ✅ View activity logs
- ✅ Filter & search data
- ✅ Export reports (coming)

### You Cannot:
- ❌ Delete admin account
- ❌ Access other admin accounts
- ❌ Modify system code
- ❌ Access database directly

---

## 🎉 You're Ready!

Everything is set up and ready to go. Start exploring and managing your Employee Portal!

**Questions? Check ADMIN_SETUP.md or ADMIN_FEATURES.md**

---

**Happy managing! 🚀**
