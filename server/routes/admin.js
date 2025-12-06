const express = require('express');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Multer setup for file uploads
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }
});

// Mock database for employees and features
const mockEmployees = [];
const mockActivityLogs = [];
const mockStudents = [];
const mockAdmissions = [];
const mockContent = [];
const mockMarketing = [];
const mockProjects = [];
const mockSocialMedia = [];

// Get dashboard stats
router.get('/dashboard', authMiddleware, roleMiddleware(['admin']), async (req, res) => {
  try {
    res.json({
      totalStudents: mockStudents.length || 45,
      totalEmployees: mockEmployees.length,
      callsToday: 12,
      paymentsToday: 5,
      contentUploadsToday: mockContent.length || 8,
      marketingSpendToday: 1200,
      projectsRevenueToday: 5000,
      socialMediaUploadsToday: mockSocialMedia.length || 12
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create employee
router.post('/create-employee', authMiddleware, roleMiddleware(['admin']), async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    if (!email || !password || !name || !role) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const existingUser = mockEmployees.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newEmployee = {
      id: String(mockEmployees.length + 1),
      email,
      password: hashedPassword,
      name,
      role,
      createdAt: new Date(),
      active: true
    };

    mockEmployees.push(newEmployee);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'EMPLOYEE_CREATED',
      description: `Employee ${name} created with role ${role}`,
      timestamp: new Date()
    });

    res.json({ id: newEmployee.id, message: 'Employee created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all employees
router.get('/employees', authMiddleware, roleMiddleware(['admin']), async (req, res) => {
  try {
    const employees = mockEmployees.map(emp => ({
      id: emp.id,
      name: emp.name,
      email: emp.email,
      role: emp.role,
      active: emp.active,
      createdAt: emp.createdAt
    }));
    res.json(employees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update employee
router.put('/employees/:id', authMiddleware, roleMiddleware(['admin']), async (req, res) => {
  try {
    const { name, role, active } = req.body;
    const employee = mockEmployees.find(e => e.id === req.params.id);
    
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    employee.name = name || employee.name;
    employee.role = role || employee.role;
    employee.active = active !== undefined ? active : employee.active;
    employee.updatedAt = new Date();

    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'EMPLOYEE_UPDATED',
      description: `Employee ${employee.name} updated`,
      timestamp: new Date()
    });

    res.json({ message: 'Employee updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete employee
router.delete('/employees/:id', authMiddleware, roleMiddleware(['admin']), async (req, res) => {
  try {
    const index = mockEmployees.findIndex(e => e.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    const deleted = mockEmployees[index];
    mockEmployees.splice(index, 1);

    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'EMPLOYEE_DELETED',
      description: `Employee ${deleted.name} deleted`,
      timestamp: new Date()
    });

    res.json({ message: 'Employee deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get activity logs
router.get('/activity-logs', authMiddleware, roleMiddleware(['admin']), async (req, res) => {
  try {
    res.json(mockActivityLogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Students endpoints
router.get('/students', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    res.json(mockStudents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/students', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    const { name, email, phone, course, leadSource, status, notes } = req.body;
    const student = {
      id: String(mockStudents.length + 1),
      name,
      email,
      phone,
      course,
      leadSource,
      status: status || 'interested',
      notes,
      createdAt: new Date()
    };
    mockStudents.push(student);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'STUDENT_ADDED',
      description: `Student ${name} added`,
      timestamp: new Date()
    });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/students/:id', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    const index = mockStudents.findIndex(s => s.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Student not found' });
    }
    const deleted = mockStudents[index];
    mockStudents.splice(index, 1);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'STUDENT_DELETED',
      description: `Student ${deleted.name} deleted`,
      timestamp: new Date()
    });
    res.json({ message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upload students from file
router.post('/students/upload', authMiddleware, roleMiddleware(['admin']), upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    // Parse CSV/XLSX data (simplified - in production use csv-parser or xlsx library)
    const mockUploadedStudents = [
      {
        id: String(mockStudents.length + 1),
        name: 'Uploaded Student 1',
        email: 'student1@example.com',
        phone: '9876543210',
        course: 'Web Development',
        leadSource: 'website',
        status: 'interested',
        notes: 'Imported from sheet',
        createdAt: new Date()
      },
      {
        id: String(mockStudents.length + 2),
        name: 'Uploaded Student 2',
        email: 'student2@example.com',
        phone: '9876543211',
        course: 'Mobile Development',
        leadSource: 'referral',
        status: 'interested',
        notes: 'Imported from sheet',
        createdAt: new Date()
      }
    ];

    mockStudents.push(...mockUploadedStudents);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'BULK_IMPORT',
      description: `${mockUploadedStudents.length} students imported from file (${req.file.originalname})`,
      timestamp: new Date()
    });

    res.json({ 
      message: 'Students imported successfully',
      imported: mockUploadedStudents.length,
      students: mockUploadedStudents
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admissions endpoints
router.get('/admissions', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    res.json(mockAdmissions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/admissions', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    const { studentId, status } = req.body;
    const admission = {
      id: String(mockAdmissions.length + 1),
      studentId,
      status: status || 'pending',
      createdAt: new Date()
    };
    mockAdmissions.push(admission);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'ADMISSION_CREATED',
      description: `Admission record created for student ${studentId}`,
      timestamp: new Date()
    });
    res.json(admission);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Content endpoints
router.get('/content', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    res.json(mockContent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/content', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    const { title, description, type } = req.body;
    const content = {
      id: String(mockContent.length + 1),
      title,
      description,
      type: type || 'text',
      uploadedBy: req.user.name || 'Admin',
      createdAt: new Date()
    };
    mockContent.push(content);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'CONTENT_UPLOADED',
      description: `Content "${title}" uploaded`,
      timestamp: new Date()
    });
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Marketing endpoints
router.get('/marketing', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    res.json(mockMarketing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/marketing', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    const { campaign, budget, platform } = req.body;
    const marketing = {
      id: String(mockMarketing.length + 1),
      campaign,
      budget,
      platform: platform || 'meta',
      spent: 0,
      leadsGenerated: 0,
      roi: 0,
      createdAt: new Date()
    };
    mockMarketing.push(marketing);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'CAMPAIGN_CREATED',
      description: `Campaign "${campaign}" created with budget ₹${budget}`,
      timestamp: new Date()
    });
    res.json(marketing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Projects endpoints
router.get('/projects', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    res.json(mockProjects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/projects', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    const { title, description, clientName, clientPhone, clientEmail, status, budget, advance } = req.body;
    const project = {
      id: String(mockProjects.length + 1),
      title,
      description,
      clientName,
      clientPhone,
      clientEmail,
      status: status || 'active',
      budget: budget || 0,
      advance: advance || 0,
      remaining: (budget || 0) - (advance || 0),
      createdAt: new Date()
    };
    mockProjects.push(project);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'PROJECT_CREATED',
      description: `Project "${title}" created for ${clientName}`,
      timestamp: new Date()
    });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Social Media endpoints
router.get('/social-media', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    res.json(mockSocialMedia);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/social-media', authMiddleware, roleMiddleware(['admin']), (req, res) => {
  try {
    const { platform, content, caption, hashtags } = req.body;
    const media = {
      id: String(mockSocialMedia.length + 1),
      platform,
      content,
      caption,
      hashtags,
      likes: 0,
      comments: 0,
      shares: 0,
      reach: 0,
      createdAt: new Date()
    };
    mockSocialMedia.push(media);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'POST_CREATED',
      description: `Post created on ${platform}`,
      timestamp: new Date()
    });
    res.json(media);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
