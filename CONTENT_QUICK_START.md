# ⚡ Content Team Panel - Quick Start (5 Minutes)

## 🚀 Run the App

```bash
npm run dev
```

Wait for both servers to start:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

---

## 🔐 Login as Content Team

Open: `http://localhost:3000`

```
Email: priya@mentneo.com
Password: password
```

Click **Login** ✅

---

## 🎯 You're Now in the Content Dashboard!

### What You See:
- 📤 6 stat cards with real-time data
- 📈 Weekly activity charts
- 📋 Pending tasks preview
- 📊 Content statistics
- 🕐 Recent activity timeline
- ⚡ Quick action buttons

---

## 📤 Upload Your First Content

1. Click **"📤 Upload Content"** button
2. Fill in the form:
   - **Title**: "My First Content"
   - **Type**: Select a type
   - **Category**: Select category
   - **Description**: Add description
   - **Tags**: Add tags
3. Upload a file (JPG, PNG, PDF, DOCX)
4. Click **"📤 Upload Content"** ✅

---

## 📁 View All Content

1. Click **"📁 My Content"** in sidebar
2. See all uploaded content in table
3. View title, type, category, status, date
4. Use search bar to find content
5. Use filters to organize

---

## 🔍 Search Content

1. Go to **My Content** page
2. Use search bar at top
3. Type:
   - Content title
   - Tags/keywords
4. Results filter instantly ✅

---

## 🎯 Filter Content

1. Go to **My Content** page
2. Click type filter dropdown
3. Select:
   - All Types
   - Text
   - Image
   - Document
   - Poster
   - Banner
4. Click status filter dropdown
5. Select:
   - All Status
   - Draft
   - Published
6. Table updates automatically ✅

---

## 📊 Dashboard Stats

### Stat Cards (6 Total)
- 📤 Content Uploaded Today
- ⏳ Pending Tasks
- 📊 Monthly Content
- 🖼️ Image Uploads
- 📄 Document Uploads
- ✍️ Text Posts

### Charts
- Last 7 Days Content Activity
- Monthly Content Trend

### Statistics
- Total Uploads
- Published Count
- Drafts Count
- Average Upload Size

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

### 9 Menu Items
1. 📊 Dashboard
2. 📤 Upload Content
3. ✍️ Text Editor (Coming)
4. 📁 My Content
5. 📋 Tasks (Coming)
6. 📝 Daily Report (Coming)
7. 📊 Activity Logs (Coming)
8. 🔔 Notifications (Coming)
9. ⚙️ Settings (Coming)

---

## 🎓 Common Tasks

### Task 1: Upload Content
1. Click **"📤 Upload Content"**
2. Fill form
3. Upload file
4. Click **"Upload"** ✅

### Task 2: View All Content
1. Click **"📁 My Content"**
2. See content table
3. View all columns

### Task 3: Search Content
1. Go to **My Content**
2. Use search bar
3. Type title/tags
4. Results appear ✅

### Task 4: Filter by Type
1. Go to **My Content**
2. Click type filter
3. Select type
4. Table updates ✅

### Task 5: Filter by Status
1. Go to **My Content**
2. Click status filter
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

### Content Not Loading
- Refresh page (F5)
- Check backend logs
- Verify Firebase connection
- Clear browser cache

### Upload Fails
- Check file format
- Verify file size
- Check internet
- Try different file

---

## 📞 Quick Help

| Problem | Solution |
|---------|----------|
| Port in use | `lsof -ti:5000 \| xargs kill -9` |
| Module error | `npm install && cd client && npm install && cd ..` |
| Login fails | `npm run seed` |
| Blank page | Refresh, check console |
| Upload fails | Check file format, verify size |

---

## 🎓 Pro Tips

1. **Use clear titles** - Easy to search
2. **Add tags** - Better organization
3. **Set due dates** - Stay organized
4. **Write descriptions** - Help others
5. **Use categories** - Organize content
6. **Check dashboard daily** - Monitor progress
7. **Filter regularly** - Find content fast
8. **Keep files organized** - Easy management

---

## 🚀 What's Next?

1. ✅ Explore the dashboard
2. ✅ Upload content
3. ✅ View all content
4. ✅ Search & filter
5. ✅ Edit content
6. ✅ Delete content
7. ✅ Monitor performance
8. ✅ Submit reports (coming)

---

## 📊 Content Team Capabilities

### You Can:
- ✅ Upload content
- ✅ View all content
- ✅ Search content
- ✅ Filter by type
- ✅ Filter by status
- ✅ Edit content
- ✅ Delete content
- ✅ View statistics
- ✅ Track uploads
- ✅ Monitor performance

### You Cannot:
- ❌ Delete other's content
- ❌ Create tasks (admin only)
- ❌ Access other team data
- ❌ Modify system settings

---

## 🎉 You're Ready!

Everything is set up and ready to go. Start uploading your content!

**Happy creating! 📝**
