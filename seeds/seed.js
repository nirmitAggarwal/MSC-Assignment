import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Activity from '../models/Activity.js';
import Todo from '../models/Todo.js';
import Note from '../models/Note.js';
import UrlShortener from '../models/UrlShortener.js';

async function seed() {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/student-dashboard');
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Activity.deleteMany({});
    await Todo.deleteMany({});
    await Note.deleteMany({});
    await UrlShortener.deleteMany({});
    console.log('✓ Cleared existing data');

    // Create demo user
    const user = new User({
      username: 'demo',
      email: 'demo@example.com',
      password: 'password123',
      preferences: {
        theme: 'dark',
        defaultCity: 'London',
        preferredUnits: {
          length: 'km',
          weight: 'kg',
          temperature: 'celsius'
        },
        notifications: true
      }
    });
    await user.save();
    console.log('✓ Created demo user');

    // Create sample todos
    const todos = await Todo.insertMany([
      {
        userId: user._id,
        title: 'Complete JavaScript project',
        description: 'Finish the student dashboard implementation',
        priority: 'high',
        completed: false
      },
      {
        userId: user._id,
        title: 'Read new article on React',
        description: 'Check out the latest React patterns',
        priority: 'medium',
        completed: false
      },
      {
        userId: user._id,
        title: 'Submit assignment',
        priority: 'high',
        completed: true
      }
    ]);
    console.log('✓ Created sample todos');

    // Create sample notes
    const notes = await Note.insertMany([
      {
        userId: user._id,
        title: 'API Design Tips',
        content: 'RESTful APIs should use proper HTTP methods. GET for reading, POST for creating, PUT for updating, DELETE for removing.',
        color: 'blue',
        isPinned: true
      },
      {
        userId: user._id,
        title: 'Study Notes',
        content: 'Remember to review database indexing for better query performance.',
        color: 'green'
      },
      {
        userId: user._id,
        title: 'Project Ideas',
        content: '1. Build ML model\n2. Create mobile app\n3. Develop IoT system',
        color: 'yellow'
      }
    ]);
    console.log('✓ Created sample notes');

    // Create sample activity logs
    const today = new Date();
    const activities = await Activity.insertMany([
      {
        userId: user._id,
        toolName: 'weather',
        action: 'Searched for weather in London',
        duration: 120
      },
      {
        userId: user._id,
        toolName: 'todo',
        action: 'Created task: Complete JavaScript project',
        duration: 300
      },
      {
        userId: user._id,
        toolName: 'notes',
        action: 'Created note: API Design Tips',
        duration: 450
      },
      {
        userId: user._id,
        toolName: 'password-gen',
        action: 'Generated password with 16 characters',
        duration: 60
      },
      {
        userId: user._id,
        toolName: 'converter',
        action: 'Converted 5 km to miles',
        duration: 30
      },
      {
        userId: user._id,
        toolName: 'url-shortener',
        action: 'Shortened URL',
        duration: 45
      }
    ]);
    console.log('✓ Created sample activities');

    // Create sample shortened URLs
    const urls = await UrlShortener.insertMany([
      {
        userId: user._id,
        originalUrl: 'https://github.com/example/student-dashboard',
        clicks: 5
      },
      {
        userId: user._id,
        originalUrl: 'https://www.coursera.org/learn/web-development',
        clicks: 12
      }
    ]);
    console.log('✓ Created sample short URLs');

    console.log('\n✅ Seed data created successfully!');
    console.log('\nDemo Credentials:');
    console.log('Email: demo@example.com');
    console.log('Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
}

seed();
