const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    image: { type: String, default: '/images/hero-repair.jpg' },
    icon: { type: String, default: 'bi-tools' },
    description: { type: String, default: '', trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Category', categorySchema);
