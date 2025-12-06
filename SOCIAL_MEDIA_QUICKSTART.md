# 🎬 Social Media Team Panel - Quick Start Guide

## ✅ System Status
- ✅ Server running on port 5001
- ✅ Client running on port 3000
- ✅ Mock authentication enabled
- ✅ All Social Media pages built and ready

---

## 🚀 Access the Application

**URL**: http://localhost:3000

---

## 🔐 Login Credentials

Use any of these test accounts to login:

### Social Media Manager (Recommended)
- **Email**: `vikram@mentneo.com`
- **Password**: `password`
- **Role**: Social Media Team

### Other Roles
- **Admin**: `admin@mentneo.com` / `password`
- **Admissions**: `raj@mentneo.com` / `password`
- **Content**: `priya@mentneo.com` / `password`
- **Marketing**: `amit@mentneo.com` / `password`
- **Projects**: `neha@mentneo.com` / `password`

---

## 📋 Social Media Panel Features

### 1. Dashboard (`/social-media`)
- Real-time stats cards
- Platform performance comparison
- Recent uploads preview
- Daily work summary
- Quick action buttons

### 2. Upload Reel (`/social-media/upload-reel`)
- Upload video content (MP4/MOV)
- Multi-platform distribution
- Caption & hashtags
- Performance metrics
- Category selection

### 3. Upload Poster (`/social-media/upload-poster`)
- Upload graphics (PNG/JPG/PDF)
- Platform selection
- Campaign management
- Caption & tags

### 4. All Uploads (`/social-media/content`)
- View all reels and posters
- Advanced filtering
- Search functionality
- Engagement tracking
- Edit/Delete options

### 5. Performance Analytics (`/social-media/performance`)
- Add performance metrics
- Track engagement rates
- Platform comparison
- Growth analysis
- Visual charts

### 6. Creative Library (`/social-media/library`)
- File repository
- Pre-built hashtag sets
- Caption templates
- File organization
- Quick copy functionality

### 7. Daily Report (`/social-media/daily-report`)
- Log daily activities
- Track uploads
- Hours worked
- Performance updates
- Work summary

### 8. Activity Logs (`/social-media/activity-logs`)
- Timeline view of all actions
- Filter by action type
- Search functionality
- Action breakdown statistics

### 9. Notifications (`/social-media/notifications`)
- Pending updates alerts
- Content requests
- Admin feedback
- Notification preferences

### 10. Settings (`/social-media/settings`)
- Profile management
- Password change
- Account security
- Preferences
- Account information

---

## 🎨 Design System

### Colors
- **Primary**: #2563EB (Blue)
- **Secondary**: #1E3A8A (Dark Blue)
- **Accent**: #4F46E5 (Purple)
- **Success**: #22C55E (Green)
- **Warning**: #F59E0B (Amber)
- **Danger**: #EF4444 (Red)

### UI Features
- Rounded cards (16px)
- Premium SaaS layout
- Smooth animations
- Fully responsive
- Clean blue-white theme

---

## 📁 Navigation

### Sidebar Menu
1. 📊 Dashboard
2. 🎥 Upload Reel
3. 📸 Upload Poster
4. 📁 All Uploads
5. 📈 Performance
6. 📚 Creative Library
7. 📋 Daily Report
8. 📊 Activity Logs
9. 🔔 Notifications
10. ⚙️ Settings

---

## 🔄 Data Flow

### Upload Workflow
1. Click "Upload Reel" or "Upload Poster"
2. Fill in required fields
3. Select platforms
4. Add optional metadata
5. Submit
6. View in "All Uploads"
7. Track performance in "Performance Analytics"

### Reporting Workflow
1. Go to "Daily Report"
2. Log work activities
3. Enter metrics
4. Submit report
5. View in "Activity Logs"

---

## 💾 Data Storage

- **Mock Database**: In-memory storage (data resets on server restart)
- **Future**: Connect to Firebase/MongoDB for persistence

---

## 🛠️ API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Social Media
- `POST /api/social-media/upload-reel` - Upload reel
- `POST /api/social-media/upload-poster` - Upload poster
- `GET /api/social-media/content` - Get all content
- `DELETE /api/social-media/content/:id` - Delete content
- `GET /api/social-media/analytics` - Get analytics
- `POST /api/social-media/analytics` - Add analytics
- `GET /api/social-media/library` - Get library
- `GET /api/social-media/daily-reports` - Get reports
- `POST /api/social-media/daily-reports` - Add report
- `GET /api/social-media/activity-logs` - Get logs
- `GET /api/social-media/dashboard` - Get dashboard stats

---

## 🎯 Key Features

✅ Multi-platform content distribution
✅ Real-time engagement tracking
✅ Performance analytics
✅ Daily work reporting
✅ Activity logging
✅ Creative asset library
✅ Notification system
✅ User settings management
✅ Responsive design
✅ Premium UI/UX

---

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

---

## 🚀 Next Steps

1. **Test all pages** - Navigate through each section
2. **Upload content** - Try uploading reels and posters
3. **Add analytics** - Track performance metrics
4. **Submit reports** - Log daily activities
5. **Check logs** - View activity timeline

---

## 📞 Support

For issues or questions:
1. Check the browser console for errors
2. Verify server is running on port 5001
3. Verify client is running on port 3000
4. Check network tab in DevTools

---

## 🎉 You're All Set!

The Social Media Team Panel is ready to use. Login with the credentials above and start exploring!

**Happy content creation! 🎬📸**
