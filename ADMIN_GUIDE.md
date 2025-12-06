# 👨‍💼 Admin Guide - Employee Portal

## Overview

The Admin Dashboard is your command center for managing the entire Employee Portal. Here's everything you can do:

## 🎯 Main Features

### 1. Dashboard Overview

When you login as admin, you see real-time stats:

```
┌─────────────────────────────────────────────────────┐
│  Total Students    │  Total Employees  │  Calls Today  │
│       0            │        6          │      0        │
├─────────────────────────────────────────────────────┤
│  Payments Today    │  Content Uploads  │ Marketing Spend│
│       0            │        0          │      $0       │
└─────────────────────────────────────────────────────┘
```

### 2. Employee Management

#### Create New Employee

1. Click **"+ Add Employee"** button
2. Fill in the form:
   - **Name**: Employee's full name
   - **Email**: Unique email address
   - **Password**: Secure password
   - **Role**: Select from 5 options

3. Click **"Create Employee"**

#### Available Roles

| Role | Team | Responsibilities |
|------|------|------------------|
| admissions | Admissions Team | Manage students, calls, payments |
| content | Content Team | Upload and manage content |
| marketing | Marketing Team | Create campaigns, track spending |
| projects | Projects Team | Manage projects and payments |
| social-media | Social Media Team | Upload reels, shorts, posters |

#### Example: Creating an Admissions Team Member

```
Name: Raj Kumar
Email: raj@mentneo.com
Password: SecurePass123
Role: admissions
```

After creation, Raj can login and access the Admissions Dashboard.

### 3. View All Employees

The Employees table shows:
- **Name** - Employee's full name
- **Email** - Login email
- **Role** - Team assignment
- **Status** - Active/Inactive
- **Actions** - Delete button

#### Delete Employee

Click the 🗑️ icon to remove an employee. They won't be able to login after deletion.

### 4. Activity Logs

Track all system activities:
- Employee logins
- Data uploads
- Record updates
- System events

Shows:
- **Type** - Activity type (call, payment, upload, etc.)
- **Description** - What happened
- **Date** - When it occurred

## 📋 Step-by-Step: Create All Team Members

### Step 1: Create Admissions Team Lead

```
Name: Raj Kumar
Email: raj.kumar@mentneo.com
Password: password123
Role: admissions
```

**What they can do:**
- View all students
- Update student status
- Track calls and payments
- Submit daily reports

### Step 2: Create Content Team Lead

```
Name: Priya Singh
Email: priya.singh@mentneo.com
Password: password123
Role: content
```

**What they can do:**
- Upload text, images, PDFs
- Submit daily work reports
- Track uploads and tasks

### Step 3: Create Marketing Team Lead

```
Name: Amit Patel
Email: amit.patel@mentneo.com
Password: password123
Role: marketing
```

**What they can do:**
- Create ad campaigns
- Track spending by platform
- Monitor leads and ROI

### Step 4: Create Projects Team Lead

```
Name: Neha Sharma
Email: neha.sharma@mentneo.com
Password: password123
Role: projects
```

**What they can do:**
- Create and manage projects
- Upload agreements
- Record payments (advance/full)

### Step 5: Create Social Media Team Lead

```
Name: Vikram Desai
Email: vikram.desai@mentneo.com
Password: password123
Role: social-media
```

**What they can do:**
- Upload reels and shorts
- Upload posters
- Track performance metrics
- Manage multiple platforms

## 🔍 Monitoring Team Activity

### View Activity Logs

1. Go to **Activity Logs** section
2. See recent activities from all teams
3. Filter by type if needed

### Dashboard Stats

Monitor key metrics:
- **Calls Today** - Total calls made by admissions team
- **Payments Today** - Payments processed
- **Content Uploads** - Content uploaded by content team
- **Marketing Spend** - Total ad spend today
- **Projects Revenue** - Revenue from projects
- **Social Media Uploads** - Reels/shorts uploaded

## 🛡️ Security Tips

1. **Strong Passwords** - Use secure passwords for all employees
2. **Regular Audits** - Check activity logs regularly
3. **Remove Inactive** - Delete employees who leave
4. **Backup Data** - Firebase auto-backs up data
5. **Unique Emails** - Each employee needs unique email

## 🚀 Best Practices

### Onboarding New Employee

1. Create account in admin panel
2. Share login credentials securely
3. Guide them to their dashboard
4. Monitor their first activities

### Managing Teams

1. Create team leads first
2. Assign team members to leads
3. Set clear responsibilities
4. Review activity logs weekly

### Data Management

1. Keep employee records updated
2. Archive inactive employees
3. Monitor storage usage
4. Regular backups (automatic)

## 📊 Understanding the Dashboard

### Stat Cards

Each card shows:
- **Label** - What's being measured
- **Value** - Current count/amount
- **Trend** - Updates in real-time

### Employee Table

Shows all active employees with:
- Quick status check
- Easy deletion
- Role identification

### Activity Log

Chronological record of:
- Who did what
- When they did it
- System events

## 🎓 Common Tasks

### Task: Add New Admissions Team Member

1. Click "+ Add Employee"
2. Enter name: "Rahul Verma"
3. Enter email: "rahul@mentneo.com"
4. Enter password: "SecurePass123"
5. Select role: "admissions"
6. Click "Create Employee"
7. Rahul can now login and manage students

### Task: Monitor Team Performance

1. Check dashboard stats
2. Review activity logs
3. Identify top performers
4. Plan team meetings

### Task: Remove Inactive Employee

1. Find employee in table
2. Click 🗑️ icon
3. Confirm deletion
4. Employee access revoked

## 🔧 Troubleshooting

### Employee Can't Login

- Verify email is correct
- Check password is correct
- Ensure employee is "Active"
- Check internet connection

### Stats Not Updating

- Refresh the page
- Check backend is running
- Verify Firebase connection
- Check browser console for errors

### Can't Create Employee

- Email might already exist
- Check all fields are filled
- Verify role is selected
- Check internet connection

## 📞 Support

For issues:
1. Check the error message
2. Review activity logs
3. Verify employee details
4. Restart the application
5. Check backend logs

---

**You're now ready to manage your Employee Portal! 🎉**
