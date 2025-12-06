# 🚀 Mentneo Employee Portal - Setup Guide

## Prerequisites
- Node.js v16+ installed
- npm or yarn
- Firebase project already created (you have the config)

## Step 1: Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..
```

## Step 2: Configure Environment Variables

Create `.env` file in the `server` directory:

```bash
PORT=5000
FIREBASE_DB_URL=https://employeeportal-53fca.firebaseio.com
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=mentneo_super_secret_key_2024
```

## Step 3: Firebase Setup (Optional - For Production)

If you want to use Firebase Admin SDK with service account:

1. Go to Firebase Console → Project Settings → Service Accounts
2. Click "Generate New Private Key"
3. Save the JSON file as `server/firebase-key.json`

**Note:** The app will work without this file using default credentials.

## Step 4: Seed Database with Demo Users

Run the seed script to create admin and team members:

```bash
npm run seed
```

This creates:
- **Admin**: admin@mentneo.com / password
- **Admissions**: raj@mentneo.com / password
- **Content**: priya@mentneo.com / password
- **Marketing**: amit@mentneo.com / password
- **Projects**: neha@mentneo.com / password
- **Social Media**: vikram@mentneo.com / password

## Step 5: Start the Application

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend on `http://localhost:3000`

## Step 6: Login

Open `http://localhost:3000` and login with:
- **Email**: admin@mentneo.com
- **Password**: password

## 🎯 Admin Features

Once logged in as admin, you can:

1. **View Dashboard Stats**
   - Total students
   - Total employees
   - Daily calls, payments, uploads

2. **Create Employees**
   - Click "+ Add Employee"
   - Fill in name, email, password, and role
   - Select from 5 team roles

3. **Manage Employees**
   - View all employees
   - Delete employees
   - Track employee status

4. **View Activity Logs**
   - See all team activities
   - Track system events

## 📋 Available Roles

1. **Admissions Team** - Manage students, calls, payments
2. **Content Team** - Upload and manage content
3. **Marketing Team** - Create campaigns, track spending
4. **Projects Team** - Manage projects and payments
5. **Social Media Team** - Upload reels, shorts, posters

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=5001 npm run server
```

### Firebase Connection Issues
- Check your internet connection
- Verify Firebase project is active
- Check `.env` file configuration

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules client/node_modules
npm install
cd client && npm install && cd ..
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/employees` - List employees
- `POST /api/admin/create-employee` - Create employee
- `DELETE /api/admin/employees/:id` - Delete employee

### Other Teams
- `/api/admissions/*` - Admissions endpoints
- `/api/content/*` - Content endpoints
- `/api/marketing/*` - Marketing endpoints
- `/api/projects/*` - Projects endpoints
- `/api/social-media/*` - Social media endpoints

## 🎨 Design Features

- Modern SaaS UI with blue-white theme
- Responsive design (mobile-friendly)
- Smooth animations and transitions
- Role-based access control
- Real-time data updates
- Clean sidebar navigation

## 📝 Next Steps

1. Integrate Cloudinary for image uploads
2. Add Google Sheets integration
3. Implement real-time notifications
4. Add advanced analytics
5. Set up email notifications
6. Deploy to production

## 🆘 Need Help?

Check the logs in terminal for error messages. Most issues are related to:
- Firebase connectivity
- Port conflicts
- Missing dependencies
- Environment variables

---

**Happy coding! 🚀**
