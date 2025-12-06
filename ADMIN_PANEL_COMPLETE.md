# 🔥 ADMIN PANEL - COMPLETE SETUP GUIDE

## ✅ What's Been Built

A comprehensive admin panel with full control over all departments:

### 📊 Dashboard Features

1. **👨‍🎓 Students Management**
   - View all students with search & filter
   - Upload students from Google Sheets (.xlsx/.csv)
   - Edit student details (name, mobile, course, email, lead source, status, notes)
   - Delete student records
   - Filter by status (Interested, Not Interested, Follow-Up, Payment Pending, Payment Completed)

2. **📞 Admissions Team Management**
   - View all admissions team members
   - Add/Edit/Delete admissions members
   - Real-time stats (calls today, status changes, follow-ups, payments)
   - Monitor team activity
   - Performance metrics (daily work reports, conversion rates, payments collected)
   - Attendance tracking

3. **📊 Content Team Management**
   - Manage content team members
   - View all content uploads (text, images, documents, banners, posters, blog)
   - Filter by content type
   - Track upload count per employee
   - Daily work reports
   - Pending tasks tracking

4. **💼 Marketing Team Management**
   - Marketing team management
   - Campaign monitoring with platform details (Meta, Google, YouTube, Instagram, LinkedIn)
   - Budget tracking and spending reports
   - Leads generated & ROI metrics
   - Daily spending breakdown
   - Platform-wise budget allocation

5. **💼 Projects Management**
   - View all projects (Active, In-Progress, Pending, Completed)
   - Client information management (name, phone, email)
   - Payment tracking (advance, full payment, remaining)
   - Project status filtering
   - File manager access
   - Deadline management

6. **🎬 Social Media Team Management**
   - Social media team management
   - Reels management across platforms (Instagram, YouTube Shorts, Facebook, LinkedIn, TikTok)
   - Poster management
   - Performance analytics (engagement rate, reach, likes, comments)
   - Creative library access
   - Daily work reports
   - Upload review with captions, hashtags, tags

7. **📋 Activity Logs**
   - Full system monitoring
   - Track all employee actions
   - Filter by team, user, date, action

8. **⚙️ Settings**
   - Employee management
   - System settings configuration
   - Company settings
   - Role management

---

## 🚀 How to Run

### Prerequisites
- Node.js installed
- npm or yarn package manager

### Step 1: Install Dependencies

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### Step 2: Start the Application

**Option A: Run both server and client together**
```bash
npm run dev
```

**Option B: Run server and client separately**

Terminal 1 - Start Server (Port 5000):
```bash
npm run server
```

Terminal 2 - Start Client (Port 3000):
```bash
npm run client
```

### Step 3: Access the Admin Panel

1. Open your browser and go to: `http://localhost:3000`
2. Login with admin credentials
3. Navigate to Admin Dashboard
4. Access all admin features from the sidebar

---

## 📁 Project Structure

```
server/
├── routes/
│   ├── admin.js          # Main admin routes
│   ├── admissions.js     # Admissions routes
│   ├── content.js        # Content routes
│   ├── marketing.js      # Marketing routes
│   ├── activityLogs.js   # Activity logs routes
│   ├── auth.js           # Authentication
│   ├── projects.js       # Projects routes
│   └── socialMedia.js    # Social media routes
├── middleware/
│   └── auth.js           # Authentication middleware
├── index.js              # Server entry point
└── .env                  # Environment variables

client/
├── src/
│   ├── pages/
│   │   ├── Admin/
│   │   │   ├── Dashboard.js          # Main admin dashboard
│   │   │   ├── StudentsPage.js       # Students management
│   │   │   ├── AdmissionsPage.js     # Admissions management
│   │   │   ├── ContentPage.js        # Content management
│   │   │   ├── MarketingPage.js      # Marketing management
│   │   │   ├── ProjectsPage.js       # Projects management
│   │   │   ├── SocialMediaPage.js    # Social media management
│   │   │   ├── ActivityLogsPage.js   # Activity logs
│   │   │   └── SettingsPage.js       # Settings
│   │   └── ...other pages
│   └── App.js            # Main app component
└── package.json
```

---

## 🔌 API Endpoints

### Admin Routes (Base: `/api/admin`)

**Dashboard**
- `GET /dashboard` - Get dashboard statistics

**Employees**
- `GET /employees` - Get all employees
- `POST /create-employee` - Create new employee
- `PUT /employees/:id` - Update employee
- `DELETE /employees/:id` - Delete employee

**Students**
- `GET /students` - Get all students
- `POST /students` - Add new student
- `DELETE /students/:id` - Delete student
- `POST /students/upload` - Upload students from file

**Admissions**
- `GET /admissions` - Get all admissions
- `POST /admissions` - Create admission record

**Content**
- `GET /content` - Get all content
- `POST /content` - Upload content

**Marketing**
- `GET /marketing` - Get all campaigns
- `POST /marketing` - Create campaign

**Projects**
- `GET /projects` - Get all projects
- `POST /projects` - Create project

**Social Media**
- `GET /social-media` - Get all posts
- `POST /social-media` - Create post

**Activity Logs**
- `GET /activity-logs` - Get all activity logs

---

## 🔐 Security Features

- JWT token-based authentication
- Role-based access control (RBAC)
- CORS protection
- Firestore security rules for data protection
- Password hashing with bcryptjs

---

## 📊 Firestore Rules

The application includes comprehensive Firestore security rules that:
- Restrict access to authenticated users only
- Enforce role-based permissions
- Protect sensitive data
- Allow admins full control
- Prevent unauthorized access

---

## 🛠️ Troubleshooting

### CORS Errors
- Make sure server is running on port 5000
- Check that client is running on port 3000
- Verify CORS configuration in `server/index.js`

### 404 Errors
- Ensure all route files exist in `server/routes/`
- Check that routes are properly registered in `server/index.js`
- Verify API endpoints match between frontend and backend

### Authentication Errors
- Check JWT token in localStorage
- Verify user role has admin access
- Check auth middleware in `server/middleware/auth.js`

### File Upload Errors
- Ensure multer is installed: `npm install multer`
- Check file size limits (50MB max)
- Verify file format is supported (.xlsx, .csv)

---

## 📝 Environment Variables

Create a `.env` file in the server directory:

```
PORT=5000
FIREBASE_DB_URL=your_firebase_url
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_UPLOAD_PRESET=your_preset
JWT_SECRET=your_jwt_secret
```

---

## ✨ Features Summary

✅ Complete admin dashboard with 8 main sections
✅ Real-time statistics and metrics
✅ Employee management across all departments
✅ Student data management with bulk import
✅ Campaign and project tracking
✅ Social media content management
✅ Activity logging and monitoring
✅ Role-based access control
✅ Responsive design
✅ Error handling and validation
✅ File upload support
✅ Search and filter capabilities

---

## 🎯 Next Steps

1. **Customize** - Modify colors, branding, and layouts
2. **Integrate** - Connect to your actual database
3. **Deploy** - Deploy to production server
4. **Monitor** - Use activity logs to monitor usage
5. **Extend** - Add more features as needed

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review error messages in browser console
3. Check server logs for backend errors
4. Verify all dependencies are installed

---

**Admin Panel Ready! 🚀**
