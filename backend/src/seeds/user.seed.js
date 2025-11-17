import { config } from 'dotenv'
import { connectDB } from '../lib/db.js'
import User from '../models/User.model.js'

config();

const seedUsers = [
  // Female Users
  {
    email: "santa@example.com",
    fullName: "Santa limbu",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    email: "samita@example.com",
    fullName: "Samita pun",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    email: "anu@example.com",
    fullName: "Anu Grg",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/3.jpg",
  },
  {
    email: "nimisha@example.com",
    fullName: "Nimisha singh",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    email: "sushmita@example.com",
    fullName: "Sushmita Gurung",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/5.jpg",
  },
  {
    email: "sumi@example.com",
    fullName: "Sumi pun",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    email: "anusha@example.com",
    fullName: "Anusha shrestha",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/7.jpg",
  },
  {
    email: "palista@example.com",
    fullName: "Palist Khikaju",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/8.jpg",
  },

  // Male Users
  {
    email: "asis@example.com",
    fullName: "Asis Singh",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    email: "ravi@example.com",
    fullName: "Ravi Singh",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    email: "sovit@example.com",
    fullName: "Sovit parajuli",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    email: "devendara@example.com",
    fullName: "Devendra koirala",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/4.jpg",
  },
  {
    email: "pawan@example.com",
    fullName: "Pawan pun",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    email: "sabin@example.com",
    fullName: "Sabin Grg",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/6.jpg",
  },
  {
    email: "saroj@example.com",
    fullName: "Saroj parajuli",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/7.jpg",
  },
];

const seedDatabase = async () => {
    try {
        await connectDB();

        await User.insertMany(seedUsers);
        console.log('Database seeded successfully');
    } catch (error) {
        console.error('Error seeding database:', error);
    }
};

// calling the function 
seedDatabase();