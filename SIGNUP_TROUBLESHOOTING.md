# 🔧 Signup Troubleshooting Guide

## ❌ "Signup failed. Please try again."

If you're seeing this error, follow these steps:

---

## ✅ Step 1: Check Server Status

### Verify Server is Running
```bash
# Check if server is running on port 5001
lsof -i :5001
```

### Expected Output
```
node index.js running on port 5001
```

### If Not Running
```bash
cd server
PORT=5001 node index.js
```

---

## ✅ Step 2: Check Network Connection

### Open Browser DevTools
1. Press `F12` or `Cmd+Option+I`
2. Go to **Network** tab
3. Try signup again
4. Look for request to `/api/auth/register`

### Check Response
- **Status**: Should be 200 or 201
- **Body**: Should contain success message

### If Error
- **Status**: 400, 401, 500
- **Body**: Contains error message

---

## ✅ Step 3: Validate Form Data

### Check These Fields
1. **Full Name** - Not empty
2. **Email** - Valid format (user@example.com)
3. **Password** - At least 6 characters
4. **Role** - Selected from dropdown

### Common Issues
- ❌ Email already exists
- ❌ Password too short
- ❌ Missing fields
- ❌ Invalid email format

---

## ✅ Step 4: Check Browser Console

### Open Console
1. Press `F12` or `Cmd+Option+I`
2. Go to **Console** tab
3. Look for error messages

### Common Errors
```
"Email already exists"
→ Use different email

"Password must be at least 6 characters"
→ Use longer password

"All fields are required"
→ Fill all fields

"Network error"
→ Check server connection
```

---

## ✅ Step 5: Clear Cache & Cookies

### Clear Browser Data
1. Press `Ctrl+Shift+Delete` (Windows)
2. Or `Cmd+Shift+Delete` (Mac)
3. Select "All time"
4. Check "Cookies" and "Cache"
5. Click "Clear"

### Refresh Page
```
F5 or Cmd+R
```

---

## ✅ Step 6: Test with Demo Account

### Try Login First
```
Email:    vikram@mentneo.com
Password: password
```

### If Login Works
- Server is fine
- Try signup again

### If Login Fails
- Server issue
- Restart server

---

## 🔍 Detailed Troubleshooting

### Issue: "Email already exists"
**Solution**: Use a different email address
```
❌ admin@mentneo.com (already exists)
✅ newuser@mentneo.com (new email)
```

### Issue: "Password must be at least 6 characters"
**Solution**: Use longer password
```
❌ pass (too short)
✅ password123 (6+ characters)
```

### Issue: "All fields are required"
**Solution**: Fill all form fields
```
✓ Full Name: John Doe
✓ Email: john@mentneo.com
✓ Password: password123
✓ Role: Social Media
```

### Issue: Network Error
**Solution**: Check server connection
```bash
# Verify server is running
curl http://localhost:5001/health

# Should return: {"status":"Server running"}
```

### Issue: CORS Error
**Solution**: Verify proxy in package.json
```json
"proxy": "http://localhost:5001"
```

---

## 🚀 Quick Fix Steps

### 1. Restart Server
```bash
# Kill existing process
lsof -ti:5001 | xargs kill -9

# Start fresh
cd server
PORT=5001 node index.js
```

### 2. Restart Client
```bash
# Kill existing process
lsof -ti:3000 | xargs kill -9

# Start fresh
cd client
npm start
```

### 3. Clear Everything
```bash
# Kill all node processes
killall -9 node

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
npm install

# Start fresh
npm run dev
```

---

## 📊 Server Logs

### Check Server Console
Look for these messages:

**Success**
```
Register error: (none)
User created successfully
```

**Error**
```
Register error: Email already exists
Register error: Password too short
Register error: All fields required
```

---

## 🧪 Test Signup

### Test Case 1: Valid Signup
```
Name:     Test User
Email:    test@mentneo.com
Password: password123
Role:     Social Media
```

**Expected**: Success message

### Test Case 2: Duplicate Email
```
Name:     Another User
Email:    admin@mentneo.com (already exists)
Password: password123
Role:     Admin
```

**Expected**: "Email already exists"

### Test Case 3: Short Password
```
Name:     Short Pass
Email:    short@mentneo.com
Password: pass (too short)
Role:     Content
```

**Expected**: "Password must be at least 6 characters"

---

## 📱 Mobile Testing

### If Signup Fails on Mobile
1. Check internet connection
2. Clear browser cache
3. Try desktop browser
4. Check server is accessible

---

## 🔐 Security Check

### Verify These
- ✅ Password is hashed
- ✅ Email is validated
- ✅ All fields required
- ✅ Error messages don't reveal user existence

---

## 📞 Still Having Issues?

### Check These Files
1. `server/routes/auth.js` - Register endpoint
2. `client/src/pages/Login.js` - Signup form
3. `server/.env` - Environment variables

### Verify These
1. Server running on port 5001
2. Client running on port 3000
3. Network connection working
4. No firewall blocking ports

---

## ✅ Verification Checklist

- [ ] Server running on port 5001
- [ ] Client running on port 3000
- [ ] Browser console shows no errors
- [ ] Network tab shows 200 response
- [ ] Form fields all filled
- [ ] Email format valid
- [ ] Password 6+ characters
- [ ] Role selected
- [ ] No duplicate email

---

## 🎉 Success!

If signup works:
1. You'll see success message
2. Form will auto-switch to login
3. Email & password pre-filled
4. Click login to access dashboard

---

**Need More Help?**

1. Check browser console (F12)
2. Check server logs
3. Verify network request
4. Restart server & client
5. Clear cache & cookies

**Signup should work now! 🚀**
