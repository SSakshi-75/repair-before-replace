const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
require('dotenv').config();

const Admin = require('./models/Admin');
const Repair = require('./models/Repair');
const Shop = require('./models/Shop');
const Category = require('./models/Category');
const { hashPassword } = require('./utils/auth');

function readPublicJson(filename) {
  const filePath = path.join(__dirname, '..', 'public', 'data', filename);
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB for seeding...');

  const adminCount = await Admin.countDocuments();
  if (adminCount === 0) {
    await Admin.create({
      name: 'Admin User',
      email: 'admin@repairbeforereplace.demo',
      passwordHash: hashPassword('Admin@123'),
      role: 'admin'
    });
    console.log('Seeded default admin: admin@repairbeforereplace.demo / Admin@123');
  }

  if ((await Category.countDocuments()) === 0) {
    const categories = readPublicJson('categories.json').map(({ id, ...rest }) => rest);
    await Category.insertMany(categories);
    console.log(`Seeded ${categories.length} categories`);
  }

  if ((await Repair.countDocuments()) === 0) {
    const repairs = readPublicJson('repairs.json').map(({ id, ...rest }) => rest);
    await Repair.insertMany(repairs);
    console.log(`Seeded ${repairs.length} repair guides`);
  }

  if ((await Shop.countDocuments()) === 0) {
    const shops = readPublicJson('shops.json').map(({ id, isDemo, ...rest }) => ({
      ...rest,
      verified: false
    }));
    await Shop.insertMany(shops);
    console.log(`Seeded ${shops.length} repair shops`);
  }

  await mongoose.disconnect();
  console.log('Seeding complete.');
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
