# 🔥 Firebase Setup & Deployment Guide

## 📋 Prerequisites

- Firebase project created
- Firebase CLI installed
- Google Cloud credentials

---

## 🚀 Step 1: Install Firebase CLI

```bash
npm install -g firebase-tools
```

---

## 🚀 Step 2: Login to Firebase

```bash
firebase login
```

---

## 🚀 Step 3: Initialize Firebase Project

```bash
firebase init
```

Select:
- ✅ Firestore
- ✅ Hosting
- ✅ Functions (optional)

---

## 🚀 Step 4: Deploy Firestore Rules

```bash
firebase deploy --only firestore:rules
```

---

## 📝 Firestore Rules

The `firestore.rules` file contains security rules for:

### Users Collection
- Users can read/write their own data
- Admins can read all user data

### Social Media Content
- Authenticated users can read all content
- Users can create/edit/delete their own content

### Analytics
- Authenticated users can read analytics
- Users can create analytics
- Users can edit/delete their own analytics

### Daily Reports
- Authenticated users can read reports
- Users can create reports
- Users can edit/delete their own reports

### Activity Logs
- Authenticated users can read logs
- Users can create logs
- Only admins can delete logs

---

## 🔐 Security Best Practices

1. **Authentication Required** - All operations require authentication
2. **User Isolation** - Users can only modify their own data
3. **Admin Access** - Admins have elevated permissions
4. **Audit Trail** - Activity logs track all changes

---

## 📊 Database Structure

```
Firestore Database
├── users/
│   └── {userId}
│       ├── email
│       ├── name
│       ├── role
│       └── createdAt
├── social-media-content/
│   └── {contentId}
│       ├── title
│       ├── type (reel/poster)
│       ├── platforms
│       ├── uploadedBy
│       └── uploadedAt
├── social-media-analytics/
│   └── {analyticsId}
│       ├── contentTitle
│       ├── platform
│       ├── metrics
│       └── date
├── social-media-reports/
│   └── {reportId}
│       ├── employeeId
│       ├── date
│       ├── activities
│       └── summary
└── activity-logs/
    └── {logId}
        ├── action
        ├── timestamp
        ├── employee
        └── details
```

---

## 🔧 Environment Variables

Create `.env` file in server directory:

```
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_DB_URL=https://your-project.firebaseio.com
JWT_SECRET=your-jwt-secret
```

---

## 📱 Deploy to Firebase Hosting

### Build Client
```bash
cd client
npm run build
```

### Deploy
```bash
firebase deploy --only hosting
```

---

## 🚀 Deploy Cloud Functions

### Create Function
```bash
firebase functions:config:set someservice.key="YOUR_KEY"
```

### Deploy
```bash
firebase deploy --only functions
```

---

## 🧪 Testing

### Test Authentication
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@mentneo.com","password":"password"}'
```

### Test Content Upload
```bash
curl -X POST http://localhost:5001/api/social-media/upload-reel \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Reel","platforms":["Instagram"]}'
```

---

## 📊 Monitoring

### Firebase Console
- Go to https://console.firebase.google.com
- Monitor real-time database activity
- Check security rules violations
- View analytics

### Cloud Logging
```bash
firebase functions:log
```

---

## 🔍 Troubleshooting

### Permission Denied Error
- Check Firestore rules
- Verify user authentication
- Check user role permissions

### Connection Failed
- Verify Firebase credentials
- Check internet connection
- Verify project ID

### Rules Not Updating
```bash
firebase deploy --only firestore:rules --force
```

---

## 📚 Firestore Best Practices

1. **Index Creation** - Firestore auto-creates indexes
2. **Batch Operations** - Use batch writes for multiple documents
3. **Real-time Listeners** - Use onSnapshot for live updates
4. **Pagination** - Implement pagination for large datasets
5. **Caching** - Enable offline persistence

---

## 🔐 Security Checklist

- [ ] Firestore rules deployed
- [ ] Authentication enabled
- [ ] User isolation implemented
- [ ] Admin access configured
- [ ] Activity logging enabled
- [ ] Backup configured
- [ ] Monitoring enabled

---

## 📞 Support

For Firebase issues:
1. Check Firebase documentation
2. Review Firestore rules
3. Check Cloud Logging
4. Verify credentials

---

## 🎉 Deployment Complete!

Your Social Media Team Panel is now deployed with Firebase!

**Access**: https://your-project.web.app
