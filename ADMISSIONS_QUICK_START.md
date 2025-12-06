# ⚡ Admissions Panel - Quick Start (5 Minutes)

## 🚀 Run the App

```bash
npm run dev
```

Wait for both servers to start:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

---

## 🔐 Login as Admissions Team

Open: `http://localhost:3000`

```
Email: raj@mentneo.com
Password: password
```

Click **Login** ✅

---

## 🎯 You're Now in the Admissions Dashboard!

### What You See:
- 📞 6 stat cards with real-time data
- 📈 Weekly activity charts
- 👥 Recent students preview
- 📊 Today's performance metrics
- ⚡ Quick action buttons

---

## 👥 View All Students

1. Click **"👥 Students"** in sidebar
2. See all students in table
3. View name, phone, course, status, payment
4. Use search bar to find students
5. Use filter dropdown to filter by status

---

## 📋 Open Student Profile

1. Go to **Students** page
2. Click any student row
3. See full profile with:
   - Basic information
   - Current status
   - Payment information
   - Quick actions
   - Notes history
   - Payment history

---

## 📞 Update Call Status

1. Open student profile
2. Click **"✏️ Update Status"** button
3. Select status:
   - 😊 Interested
   - ❌ Not Interested
   - ⏰ Follow-up
   - ❓ Not Answered
   - 📞 Busy
   - ❌ Wrong Number
4. Add notes (optional)
5. Set follow-up date (optional)
6. Click **"Update Status"** ✅

---

## 💰 Record Payment

1. Open student profile
2. Click **"💳 Add Payment"** button
3. Enter amount
4. Select payment type:
   - Advance Payment
   - Full Payment
5. Add transaction reference
6. Add payment notes
7. Click **"Record Payment"** ✅

---

## 🔍 Search Students

1. Go to **Students** page
2. Use search bar at top
3. Type:
   - Student name
   - Phone number
   - Course name
4. Results filter instantly ✅

---

## 🎯 Filter by Status

1. Go to **Students** page
2. Click status filter dropdown
3. Select:
   - All Students
   - Interested
   - Not Interested
   - Follow-up
   - Not Answered
   - Payment Pending
   - Payment Completed
4. Table updates automatically ✅

---

## 📊 Dashboard Stats

### Stat Cards (6 Total)
- 📞 Calls Today
- ⏰ Follow-ups Pending
- 😊 Interested Students
- ❓ Not Answered
- 💰 Payments Collected
- 🆕 New Leads Today

### Performance Metrics
- Calls Made
- Conversion Rate
- Avg Call Duration
- Follow-ups Set

---

## 🎨 Design Highlights

### Colors
- 🔵 Primary Blue: #2563EB
- 🟦 Dark Navy: #1E3A8A
- 🟪 Indigo: #4F46E5
- 🟢 Success: #22C55E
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

## 🎯 Sidebar Navigation

### 8 Menu Items
1. 📊 Dashboard
2. 👥 Students
3. 📞 Call Status (Coming)
4. 💰 Payments (Coming)
5. 📝 Daily Report (Coming)
6. 📋 Activity Logs (Coming)
7. 🔔 Notifications (Coming)
8. ⚙️ Settings (Coming)

---

## 🎓 Common Tasks

### Task 1: View All Students
1. Click **"👥 Students"**
2. See student table
3. View all columns

### Task 2: Update Status
1. Open student profile
2. Click **"✏️ Update Status"**
3. Select status
4. Click **"Update Status"** ✅

### Task 3: Record Payment
1. Open student profile
2. Click **"💳 Add Payment"**
3. Enter amount
4. Click **"Record Payment"** ✅

### Task 4: Search Student
1. Go to **Students**
2. Use search bar
3. Type name/phone/course
4. Results appear ✅

### Task 5: Filter by Status
1. Go to **Students**
2. Click filter dropdown
3. Select status
4. Table updates ✅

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

### Students Not Loading
- Refresh page (F5)
- Check backend logs
- Verify Firebase connection
- Clear browser cache

### Search Not Working
- Clear search box
- Type slowly
- Check spelling
- Refresh page

---

## 📞 Quick Help

| Problem | Solution |
|---------|----------|
| Port in use | `lsof -ti:5000 \| xargs kill -9` |
| Module error | `npm install && cd client && npm install && cd ..` |
| Login fails | `npm run seed` |
| Blank page | Refresh, check console |
| Data not loading | Check backend, verify connection |

---

## 🎓 Pro Tips

1. **All demo passwords are "password"** - Change in production
2. **Use search for quick access** - Faster than scrolling
3. **Filter by status** - Organize your workflow
4. **Add detailed notes** - Help future follow-ups
5. **Record payments immediately** - Don't forget
6. **Set follow-up dates** - Stay organized
7. **Check dashboard daily** - Monitor performance
8. **Update status after calls** - Keep data fresh

---

## 🚀 What's Next?

1. ✅ Explore the dashboard
2. ✅ View all students
3. ✅ Open student profiles
4. ✅ Update call statuses
5. ✅ Record payments
6. ✅ Add notes
7. ✅ Monitor performance
8. ✅ Generate reports (coming)

---

## 📊 Admissions Capabilities

### You Can:
- ✅ View all students
- ✅ Search students
- ✅ Filter by status
- ✅ Update call status
- ✅ Record payments
- ✅ Add notes
- ✅ Set follow-ups
- ✅ View history
- ✅ Monitor performance
- ✅ Track conversion rate

### You Cannot:
- ❌ Delete students
- ❌ Create students (admin only)
- ❌ Access other team data
- ❌ Modify system settings

---

## 🎉 You're Ready!

Everything is set up and ready to go. Start managing your student leads!

**Happy calling! 📞**
