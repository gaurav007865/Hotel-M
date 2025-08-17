const mongoose = require('mongoose');
require('dotenv').config();

// Import Admin model
const Admin = require('./models/Admin');

// Hardcoded admin credentials
const hardcodedAdmin = {
    username: 'admin',
    password: 'admin123', // In production, this should be hashed
    email: 'admin@hotel.com',
    fullName: 'System Administrator',
    role: 'admin',
    isActive: true
};

// Connect to MongoDB
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel_management', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('Connected to MongoDB successfully!');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
}

// Seed admin user
async function seedAdmin() {
    try {
        console.log('Starting admin user creation...');
        
        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ username: hardcodedAdmin.username });
        
        if (existingAdmin) {
            console.log('Admin user already exists!');
            console.log('Username:', existingAdmin.username);
            console.log('Email:', existingAdmin.email);
            console.log('Full Name:', existingAdmin.fullName);
            return;
        }
        
        // Create new admin user
        const admin = new Admin(hardcodedAdmin);
        await admin.save();
        
        console.log('Admin user created successfully!');
        console.log('Username:', admin.username);
        console.log('Password:', admin.password);
        console.log('Email:', admin.email);
        console.log('Full Name:', admin.fullName);
        console.log('\n⚠️  IMPORTANT: Change the default password in production!');
        
    } catch (error) {
        console.error('Error creating admin user:', error);
    } finally {
        mongoose.connection.close();
        console.log('Database connection closed.');
    }
}

// Run the seeder
if (require.main === module) {
    seedAdmin();
}

module.exports = { seedAdmin };
