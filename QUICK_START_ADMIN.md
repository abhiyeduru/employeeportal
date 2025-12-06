# 🚀 QUICK START - ADMIN PANEL

## ⚡ Fastest Way to Get Started

### Step 1: Kill Any Existing Processes on Port 5000

```bash
# On macOS/Linux
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Or manually
kill -9 <PID>
```

### Step 2: Start the Application

**Option A: Run Everything Together (Recommended)**
```bash
npm run dev
```

**Option B: Run Separately**

Terminal 1:
```bash
npm run server
```

Terminal 2:
```bash
npm run client
```

### Step 3: Access Admin Panel

1. Open browser: `http://localhost:3000`
2. Login with admin account
3. Click "Admin Dashboard" or navigate to `/admin`

---

## 🎯 Admin Panel URLs

| Feature | URL |
|---------|-----|
| Main Dashboard | http://localhost:3000/admin |
| Students | http://localhost:3000/admin/students |
| Admissions | http://localhost:3000/admin/admissions |
| Content | http://localhost:3000/admin/content |
| Marketing | http://localhost:3000/admin/marketing |
| Projects | http://localhost:3000/admin/projects |
| Social Media | http://localhost:3000/admin/social-media |
| Activity Logs | http://localhost:3000/admin/logs |
| Settings | http://localhost:3000/admin/settings |

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Find process on port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or use different port
PORT=5001 npm run server
```

### Clear Node Modules Cache
```bash
rm -rf node_modules
npm install
```

### Reset Everything
```bash
# Kill all node processes
killall node

# Clear cache
rm -rf node_modules
npm cache clean --force

# Reinstall
npm install
cd client && npm install && cd ..

# Start fresh
npm run dev
```

---

## 📊 What You Can Do

✅ Manage students (add, edit, delete, bulk import)
✅ Manage admissions team
✅ Manage content team
✅ Manage marketing campaigns
✅ Manage projects
✅ Manage social media team
✅ View activity logs
✅ Configure settings
✅ Track real-time statistics
✅ Search and filter data

---

## 🎨 Admin Features

### Students Section
- View all students
- Search by name/email/phone
- Filter by status
- Upload from CSV/XLSX
- Add/Edit/Delete students

### Admissions Section
- View team members
- Add/Edit/Delete members
- Track daily calls
- Monitor conversions
- View performance metrics

### Content Section
- Manage content team
- View uploads by type
- Track work reports
- Monitor pending tasks

### Marketing Section
- Manage campaigns
- Track budget & spending
- Monitor ROI
- View platform breakdown

### Projects Section
- View all projects
- Track client info
- Monitor payments
- Manage deadlines

### Social Media Section
- Manage team
- View reels & posters
- Track engagement
- View analytics

### Activity Logs
- Monitor all actions
- Filter by team/user/date
- Track system events

### Settings
- Manage employees
- Configure system
- Update company info

---

## 💡 Tips

1. **Bulk Import Students**: Use the upload feature to import from Google Sheets
2. **Real-time Stats**: Dashboard updates automatically
3. **Search**: Use search bars to quickly find records
4. **Filters**: Use status filters to organize data
5. **Activity Logs**: Check logs to audit all actions

---

## 🆘 Need Help?

1. Check browser console for errors (F12)
2. Check server logs in terminal
3. Verify all ports are correct (3000 for client, 5000 for server)
4. Make sure you're logged in as admin
5. Clear browser cache if UI looks broken

---

**Ready to go! 🎉**
