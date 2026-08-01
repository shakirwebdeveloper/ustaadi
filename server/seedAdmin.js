require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/db');

const seedAdmin = async () => {
  await connectDB();

  const existing = await User.findOne({ email: 'admin@ustaadi.com' });
  if (existing) {
    console.log('Admin already exists');
    process.exit(0);
  }

  await User.create({
    name: 'Admin',
    email: 'admin@ustaadi.com',
    password: 'Admin@123456',
    role: 'admin',
    isInstructor: true,
  });

  console.log('Admin created: admin@ustaadi.com / Admin@123456');
  process.exit(0);
};

seedAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
