const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const admin = require('firebase-admin');
const multer = require('multer');

dotenv.config();

const app = express();

// Multer setup for file uploads
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

// Middleware
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:5000',
      'http://localhost:5001',
      'http://127.0.0.1:3000',
      'http://127.0.0.1:3001',
      'http://127.0.0.1:5000'
    ];
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

// Handle preflight requests
app.options('*', cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Make upload middleware available globally
app.use((req, res, next) => {
  req.upload = upload;
  next();
});

// Firebase Admin Setup
let db = null;
let firebaseInitialized = false;

try {
  const serviceAccount = require('./firebase-key.json');
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: process.env.FIREBASE_DB_URL
  });
  db = admin.firestore();
  firebaseInitialized = true;
  console.log('✅ Firebase initialized successfully');
} catch (error) {
  console.log('⚠️  Firebase not available, using mock database');
  firebaseInitialized = false;
}

// Mock database for when Firebase is not available
const mockDb = {
  users: [],
  content: [],
  analytics: [],
  reports: [],
  logs: []
};

// Export both db and mockDb
module.exports.db = db;
module.exports.mockDb = mockDb;
module.exports.firebaseInitialized = firebaseInitialized;

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/admissions', require('./routes/admissionsEmployee'));
app.use('/api/content', require('./routes/content'));
app.use('/api/marketing', require('./routes/marketing'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/social-media', require('./routes/socialMedia'));
app.use('/api/activity-logs', require('./routes/activityLogs'));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
