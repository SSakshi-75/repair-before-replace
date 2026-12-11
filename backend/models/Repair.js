const mongoose = require('mongoose');

const repairSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, trim: true },
    image: { type: String, default: '/images/hero-repair.jpg' },
    description: { type: String, required: true, trim: true },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Advanced'],
      default: 'Easy'
    },
    estimatedTime: { type: String, required: true, trim: true },
    minCost: { type: Number, default: 0, min: 0 },
    maxCost: { type: Number, default: 0, min: 0 },
    popular: { type: Boolean, default: false },
    tools: { type: [String], default: [] },
    steps: { type: [String], default: [] },
    safetyNotes: { type: [String], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Repair', repairSchema);
