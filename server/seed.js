const admin = require('firebase-admin');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

// Initialize Firebase
try {
  const serviceAccount = require('./firebase-key.json');
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: process.env.FIREBASE_DB_URL
  });
} catch (error) {
  console.log('Using default Firebase credentials');
  admin.initializeApp({
    projectId: 'employeeportal-53fca',
    databaseURL: process.env.FIREBASE_DB_URL
  });
}

const db = admin.firestore();

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seed...');

    // Create admin user
    const adminPassword = await bcrypt.hash('password', 10);
    const adminRef = await db.collection('users').add({
      email: 'admin@mentneo.com',
      password: adminPassword,
      name: 'Admin User',
      role: 'admin',
      createdAt: new Date(),
      active: true
    });
    console.log('✅ Admin user created:', adminRef.id);

    // Create sample employees for each role
    const employees = [
      { name: 'Raj Kumar', email: 'raj@mentneo.com', role: 'admissions' },
      { name: 'Priya Singh', email: 'priya@mentneo.com', role: 'content' },
      { name: 'Amit Patel', email: 'amit@mentneo.com', role: 'marketing' },
      { name: 'Neha Sharma', email: 'neha@mentneo.com', role: 'projects' },
      { name: 'Vikram Desai', email: 'vikram@mentneo.com', role: 'social-media' }
    ];

    for (const emp of employees) {
      const hashedPassword = await bcrypt.hash('password', 10);
      const empRef = await db.collection('users').add({
        email: emp.email,
        password: hashedPassword,
        name: emp.name,
        role: emp.role,
        createdAt: new Date(),
        active: true
      });
      console.log(`✅ ${emp.role} employee created:`, emp.name);
    }

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 Login Credentials:');
    console.log('   Admin: admin@mentneo.com / password');
    console.log('   Admissions: raj@mentneo.com / password');
    console.log('   Content: priya@mentneo.com / password');
    console.log('   Marketing: amit@mentneo.com / password');
    console.log('   Projects: neha@mentneo.com / password');
    console.log('   Social Media: vikram@mentneo.com / password');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
