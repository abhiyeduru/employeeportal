# 🚀 RUN THE APP NOW

## Copy & Paste These Commands

### Option 1: Automatic (Recommended)

**macOS/Linux Users:**
```bash
chmod +x start.sh && ./start.sh
```

**Windows Users:**
```bash
start.bat
```

Then skip to "Open Browser" section below.

---

### Option 2: Manual Steps

#### Step 1: Install Dependencies
```bash
npm install
cd client && npm install && cd ..
```

#### Step 2: Seed Database
```bash
npm run seed
```

You should see:
```
✅ Admin user created
✅ admissions employee created: Raj Kumar
✅ content employee created: Priya Singh
✅ marketing employee created: Amit Patel
✅ projects employee created: Neha Sharma
✅ social-media employee created: Vikram Desai

🎉 Database seeded successfully!
```

#### Step 3: Start the App
```bash
npm run dev
```

You should see:
```
Backend running on port 5000
Frontend running on port 3000
```

---

## 🌐 Open Browser

Go to: **http://localhost:3000**

You should see the login page.

---

## 🔐 Login

Use these credentials:

```
Email: admin@mentneo.com
Password: password
```

Click **Login**

---

## ✅ You're In!

You should now see the Admin Dashboard with:
- Dashboard stats
- Employee list
- Activity logs
- "+ Add Employee" button

---

## 🎮 Try These Next

### 1. Create a New Employee

1. Click **"+ Add Employee"**
2. Fill in:
   - Name: `John Doe`
   - Email: `john@mentneo.com`
   - Password: `password123`
   - Role: `admissions`
3. Click **"Create Employee"**
4. See success message ✅

### 2. View Employees

Scroll down to see the employee table with:
- Name
- Email
- Role
- Status
- Delete button

### 3. Logout & Login as Different Role

1. Click **Logout** (top right)
2. Login with: `raj@mentneo.com` / `password`
3. See Admissions Dashboard
4. Explore features

### 4. Try Other Roles

```
Content Team:     priya@mentneo.com / password
Marketing Team:   amit@mentneo.com / password
Projects Team:    neha@mentneo.com / password
Social Media:     vikram@mentneo.com / password
```

---

## 🛑 Stop the App

Press **Ctrl+C** in the terminal where `npm run dev` is running.

---

## 🔄 Restart the App

```bash
npm run dev
```

---

## 🆘 If Something Goes Wrong

### Backend won't start
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Try again
npm run dev
```

### Can't login
```bash
# Reseed the database
npm run seed

# Try login again
```

### Module errors
```bash
# Reinstall everything
rm -rf node_modules client/node_modules
npm install && cd client && npm install && cd ..
npm run seed
npm run dev
```

### Port 3000 or 5000 in use
```bash
# Find what's using port 5000
lsof -i :5000

# Kill it
lsof -ti:5000 | xargs kill -9

# Try again
npm run dev
```

---

## 📊 What You Should See

### Login Page
- Mentneo logo
- Email input
- Password input
- Login button
- Demo credentials shown

### Admin Dashboard
- 6 stat cards (Students, Employees, Calls, etc.)
- "+ Add Employee" button
- Employee table
- Activity logs table

### After Creating Employee
- Success message appears
- New employee in table
- Can login with new credentials

---

## 🎯 Success Checklist

- [ ] App is running (no errors in terminal)
- [ ] Can access http://localhost:3000
- [ ] Login page loads
- [ ] Can login with admin@mentneo.com
- [ ] Admin dashboard shows
- [ ] Can create new employee
- [ ] Can see employee in table
- [ ] Can logout
- [ ] Can login as different role

---

## 📞 Quick Help

| Problem | Solution |
|---------|----------|
| Port in use | `lsof -ti:5000 \| xargs kill -9` |
| Module not found | `npm install && cd client && npm install && cd ..` |
| Login fails | `npm run seed` |
| Blank page | Refresh browser, check console |
| Backend error | Check terminal for error message |

---

## 🎉 You're Ready!

Everything is set up and ready to go. Just run the commands above and start exploring!

**Questions? Check START_HERE.md or ADMIN_GUIDE.md**

---

**Happy coding! 🚀**
