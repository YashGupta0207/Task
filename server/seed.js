const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Project = require('./models/Project');
const Task = require('./models/Task');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding');

    // 1. Setup Admin User
    const adminEmail = 'gupta.yash0702@gmail.com';
    let adminUser = await User.findOne({ email: adminEmail });
    
    if (!adminUser) {
      console.log('Creating Admin User...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Yash1234!', salt);
      adminUser = await User.create({
        name: 'Yash',
        email: adminEmail,
        password: hashedPassword,
        role: 'Admin'
      });
    } else {
      console.log('Updating existing user to Admin...');
      adminUser.role = 'Admin';
      await adminUser.save();
    }
    
    // 2. Create Dummy Members
    console.log('Creating Dummy Members...');
    const salt = await bcrypt.genSalt(10);
    const dummyPassword = await bcrypt.hash('Member123!', salt);
    
    const alice = await User.findOneAndUpdate(
      { email: 'alice@example.com' },
      { name: 'Alice Smith', email: 'alice@example.com', password: dummyPassword, role: 'Member' },
      { upsert: true, new: true }
    );
    
    const bob = await User.findOneAndUpdate(
      { email: 'bob@example.com' },
      { name: 'Bob Jones', email: 'bob@example.com', password: dummyPassword, role: 'Member' },
      { upsert: true, new: true }
    );

    // 3. Create Dummy Project
    console.log('Creating Dummy Project...');
    const project = await Project.create({
      name: 'Website Redesign',
      description: 'Overhauling the company website to use Tailwind v4 and React.',
      creator: adminUser._id,
      members: [adminUser._id, alice._id, bob._id]
    });

    // 4. Create Dummy Tasks
    console.log('Creating Dummy Tasks...');
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);

    await Task.create([
      {
        title: 'Design new landing page mockups',
        description: 'Create high-fidelity mockups for the new hero section and feature list.',
        project: project._id,
        assignee: alice._id,
        status: 'In Progress',
        priority: 'High',
        dueDate: nextWeek,
        creator: adminUser._id
      },
      {
        title: 'Setup Vite project',
        description: 'Initialize Vite with React and TailwindCSS configuration.',
        project: project._id,
        assignee: bob._id,
        status: 'Done',
        priority: 'Medium',
        creator: adminUser._id
      },
      {
        title: 'Implement Authentication',
        description: 'Add JWT logic to the backend and AuthContext to frontend.',
        project: project._id,
        assignee: adminUser._id,
        status: 'To Do',
        priority: 'High',
        dueDate: today,
        creator: adminUser._id
      },
      {
        title: 'Write project documentation',
        description: 'Draft the README file explaining the setup process.',
        project: project._id,
        status: 'To Do',
        priority: 'Low',
        creator: adminUser._id
      }
    ]);

    console.log('Seeding complete! Data successfully added.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
