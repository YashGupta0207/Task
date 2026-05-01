const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

dotenv.config();

const updatePassword = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    const email = 'gupta.yash0702@gmail.com';
    const newPassword = 'Yash1234';

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    const user = await User.findOneAndUpdate(
      { email },
      { 
        name: 'Yash', 
        email: email, 
        password: hashedPassword, 
        role: 'Admin' 
      },
      { upsert: true, new: true }
    );

    console.log(`Password successfully set/updated for ${email}. User is Admin.`);
    process.exit(0);
  } catch (error) {
    console.error('Error updating password:', error);
    process.exit(1);
  }
};

updatePassword();
