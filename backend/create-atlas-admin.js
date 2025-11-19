// create-atlas-admin.js
const mongoose = require('mongoose');
const Admin = require('./models/Admin'); // Assumes your model is in ./models/Admin.js
require('dotenv').config(); // Use the dotenv package to load .env variables

// --- CONFIGURATION ---
// The email and password for the new admin you want to create
const NEW_ADMIN_EMAIL = 'admin@example.com';
const NEW_ADMIN_PASSWORD = 'admin123';
// --------------------

const createAdmin = async () => {
    // 1. Check if the MONGO_URI is loaded
    if (!process.env.MONGO_URI) {
        console.error('❌ ERROR: MONGO_URI environment variable not found.');
        console.error('Please create a .env file and add your MongoDB Connection String.');
        return; // Exit the function early
    }

    console.log('Connecting to database...');
    try {
        // 2. Connect to MongoDB using Mongoose
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Database connected successfully!');

        // 3. Check if the admin already exists
        const adminExists = await Admin.findOne({ email: NEW_ADMIN_EMAIL });
        if (adminExists) {
            console.warn(`⚠️  Admin with email '${NEW_ADMIN_EMAIL}' already exists.`);
            return; // Exit if user is already there
        }

        // 4. Create the new admin (your pre-save hook will hash the password)
        console.log(`Creating admin with email: ${NEW_ADMIN_EMAIL}...`);
        await Admin.create({
            email: NEW_ADMIN_EMAIL,
            password: NEW_ADMIN_PASSWORD,
        });

        console.log('✅ Admin account created successfully!');

    } catch (error) {
        // 5. Catch and display any errors
        console.error('❌ An error occurred:');
        console.error(error);
    } finally {
        // 6. VERY IMPORTANT: Close the database connection
        // This allows the script to exit cleanly.
        console.log('Closing database connection...');
        await mongoose.connection.close();
    }
};

// Run the async function
createAdmin();