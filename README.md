# Mentneo Employee Portal

A modern, role-based Employee Portal built with React, Node.js, Firebase, and Cloudinary.

## Features

### 6 Role-Based Modules:
1. **Admin** - Manage employees, view activity logs, system overview
2. **Admissions Team** - Manage students, track calls, handle payments
3. **Content Team** - Upload and manage content (text, images, PDFs)
4. **Marketing Team** - Create campaigns, track spending and leads
5. **Projects Team** - Manage projects, track payments and earnings
6. **Social Media Team** - Upload reels, shorts, posters, track performance

## Tech Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express
- **Database**: Firebase Firestore
- **Storage**: Cloudinary
- **Authentication**: JWT

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Firebase account
- Cloudinary account

### 1. Clone & Install Dependencies

```bash
npm install
cd client && npm install && cd ..
```

### 2. Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Download your service account key
3. Save it as `server/firebase-key.json`

### 3. Environment Variables

Create `.env` file in the `server` directory:

```
PORT=5000
FIREBASE_DB_URL=your_firebase_db_url
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=your_jwt_secret_key
```

### 4. Run the Application

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend on `http://localhost:3000`

## Project Structure

```
├── server/
│   ├── routes/
│   │   ├── auth.js
│   │   ├── admin.js
│   │   ├── admissions.js
│   │   ├── content.js
│   │   ├── marketing.js
│   │   ├── projects.js
│   │   ├── socialMedia.js
│   │   └── activityLogs.js
│   ├── middleware/
│   │   └── auth.js
│   └── index.js
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Admin/
│   │   │   ├── Admissions/
│   │   │   ├── Content/
│   │   │   ├── Marketing/
│   │   │   ├── Projects/
│   │   │   └── SocialMedia/
│   │   ├── components/
│   │   │   ├── Sidebar.js
│   │   │   └── Header.js
│   │   ├── App.js
│   │   └── index.js
│   └── public/
└── README.md
```

## Default Login Credentials

```
Email: admin@mentneo.com
Password: password
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/employees` - List all employees
- `POST /api/admin/create-employee` - Create new employee
- `GET /api/admin/activity-logs` - View activity logs

### Admissions
- `GET /api/admissions/students` - List students
- `PUT /api/admissions/students/:id` - Update student
- `GET /api/admissions/dashboard` - Dashboard stats

### Content
- `POST /api/content/upload` - Upload content
- `GET /api/content` - Get user's content
- `POST /api/content/daily-report` - Submit daily report
- `GET /api/content/dashboard` - Dashboard stats

### Marketing
- `POST /api/marketing/campaign` - Create campaign
- `GET /api/marketing` - Get campaigns
- `GET /api/marketing/dashboard` - Dashboard stats

### Projects
- `POST /api/projects` - Create project
- `GET /api/projects` - Get projects
- `POST /api/projects/:id/payment` - Record payment
- `GET /api/projects/dashboard` - Dashboard stats

### Social Media
- `POST /api/social-media/upload` - Upload content
- `GET /api/social-media` - Get content
- `PUT /api/social-media/:id/performance` - Update performance metrics
- `GET /api/social-media/dashboard` - Dashboard stats

## Design Features

- Modern SaaS-style UI with blue-white theme
- Responsive design (mobile-friendly)
- Smooth animations and transitions
- Role-based access control
- Real-time activity tracking
- Clean sidebar navigation
- Dashboard with stats and graphs

## Next Steps

1. Integrate Cloudinary for image uploads
2. Add Google Sheets integration for student data import
3. Implement real-time notifications
4. Add advanced analytics and reporting
5. Set up email notifications
6. Add data export functionality

## License

MIT
