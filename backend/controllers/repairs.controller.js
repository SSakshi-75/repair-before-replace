const Repair = require('../models/Repair');

async function getAllRepairs(req, res, next) {
  try {
    const { q, category, difficulty } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = String(category);
    }
    if (difficulty && difficulty !== 'All') {
      filter.difficulty = String(difficulty);
    }
    if (q) {
      const regex = new RegExp(String(q).trim(), 'i');
      filter.$or = [{ title: regex }, { description: regex }, { category: regex }];
    }

    const repairs = await Repair.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: repairs });
  } catch (err) {
    next(err);
  }
}

async function getRepairById(req, res, next) {
  try {
    const repair = await Repair.findById(req.params.id);
    if (!repair) {
      return res.status(404).json({ success: false, message: 'Repair guide not found.' });
    }
    res.json({ success: true, data: repair });
  } catch (err) {
    next(err);
  }
}

async function createRepair(req, res, next) {
  try {
    const title = String(req.body.title || '').trim();
    const category = String(req.body.category || '').trim();
    const description = String(req.body.description || '').trim();
    const estimatedTime = String(req.body.estimatedTime || '').trim();
    const minCost = Number(req.body.minCost ?? 0);
    const maxCost = Number(req.body.maxCost ?? 0);

    if (!title || title.length < 3 || !category || !description || !estimatedTime) {
      return res.status(400).json({
        success: false,
        message: 'Title (min 3 chars), category, description, and estimated time are required.'
      });
    }
    if (minCost < 0 || maxCost < 0 || maxCost < minCost) {
      return res.status(400).json({
        success: false,
        message: 'Valid cost range required (maxCost must be >= minCost).'
      });
    }

    const slug =
      String(req.body.slug || '').trim() ||
      `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${Date.now()}`;

    const repair = await Repair.create({
      ...req.body,
      title,
      category,
      description,
      estimatedTime,
      minCost,
      maxCost,
      slug
    });
    res.status(201).json({ success: true, data: repair });
  } catch (err) {
    next(err);
  }
}

async function updateRepair(req, res, next) {
  try {
    const minCost = req.body.minCost !== undefined ? Number(req.body.minCost) : undefined;
    const maxCost = req.body.maxCost !== undefined ? Number(req.body.maxCost) : undefined;
    if (
      (minCost !== undefined && minCost < 0) ||
      (maxCost !== undefined && maxCost < 0) ||
      (minCost !== undefined && maxCost !== undefined && maxCost < minCost)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Valid cost range required (maxCost must be >= minCost).'
      });
    }

    const updated = await Repair.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Repair guide not found.' });
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}

async function deleteRepair(req, res, next) {
  try {
    const deleted = await Repair.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Repair guide not found.' });
    }
    res.json({ success: true, message: 'Repair guide deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllRepairs,
  getRepairById,
  createRepair,
  updateRepair,
  deleteRepair
};
