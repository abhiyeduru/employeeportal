const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const router = express.Router();

// Mock users database for testing (in-memory)
const mockUsers = [
  {
    id: '1',
    email: 'admin@mentneo.com',
    password: '$2a$10$YourHashedPasswordHere', // 'password' hashed
    name: 'Admin User',
    role: 'admin'
  },
  {
    id: '2',
    email: 'raj@mentneo.com',
    password: '$2a$10$YourHashedPasswordHere',
    name: 'Raj Kumar',
    role: 'admissions'
  },
  {
    id: '3',
    email: 'priya@mentneo.com',
    password: '$2a$10$YourHashedPasswordHere',
    name: 'Priya Singh',
    role: 'content'
  },
  {
    id: '4',
    email: 'amit@mentneo.com',
    password: '$2a$10$YourHashedPasswordHere',
    name: 'Amit Patel',
    role: 'marketing'
  },
  {
    id: '5',
    email: 'neha@mentneo.com',
    password: '$2a$10$YourHashedPasswordHere',
    name: 'Neha Sharma',
    role: 'projects'
  },
  {
    id: '6',
    email: 'vikram@mentneo.com',
    password: '$2a$10$YourHashedPasswordHere',
    name: 'Vikram Desai',
    role: 'social-media'
  }
];

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    // Validate required fields
    if (!email || !password || !name || !role) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Check if email already exists
    const existingUser = mockUsers.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    // Validate password length
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create new user
    const newUser = {
      id: String(mockUsers.length + 1),
      email,
      password: hashedPassword,
      name,
      role,
      createdAt: new Date()
    };

    // Add to mock database
    mockUsers.push(newUser);
    
    res.json({ 
      id: newUser.id, 
      message: 'User created successfully',
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Signup failed. Please try again.' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user in mock database
    const user = mockUsers.find(u => u.email === email);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // For demo purposes, accept 'password' as the password
    let isPasswordValid = false;
    try {
      isPasswordValid = password === 'password' || await bcrypt.compare(password, user.password);
    } catch (err) {
      // If bcrypt fails, just check if password matches
      isPasswordValid = password === 'password';
    }
    
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      process.env.JWT_SECRET || 'mentneo_super_secret_key_2024',
      { expiresIn: '24h' }
    );

    res.json({ 
      token, 
      user: { 
        id: user.id, 
        name: user.name, 
        role: user.role,
        email: user.email
      } 
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed. Please try again.' });
  }
});

module.exports = router;
