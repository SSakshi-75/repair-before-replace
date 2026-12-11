const Shop = require('../models/Shop');

async function getAllShops(req, res, next) {
  try {
    const { city, category, q } = req.query;
    const filter = {};

    if (city && city !== 'All') {
      filter.city = new RegExp(`^${String(city).trim()}$`, 'i');
    }
    if (category && category !== 'All') {
      filter.categories = String(category);
    }
    if (q) {
      const regex = new RegExp(String(q).trim(), 'i');
      filter.$or = [{ name: regex }, { address: regex }, { city: regex }];
    }

    const shops = await Shop.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: shops });
  } catch (err) {
    next(err);
  }
}

async function getShopById(req, res, next) {
  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) {
      return res.status(404).json({ success: false, message: 'Repair shop not found.' });
    }
    res.json({ success: true, data: shop });
  } catch (err) {
    next(err);
  }
}

async function createShop(req, res, next) {
  try {
    const name = String(req.body.name || '').trim();
    const city = String(req.body.city || '').trim();
    const address = String(req.body.address || '').trim();
    const phone = String(req.body.phone || '').trim();

    if (!name || name.length < 2 || !city || !address || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Shop name, city, address, and phone are required.'
      });
    }

    const shop = await Shop.create({ ...req.body, name, city, address, phone });
    res.status(201).json({ success: true, data: shop });
  } catch (err) {
    next(err);
  }
}

async function updateShop(req, res, next) {
  try {
    const updated = await Shop.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Repair shop not found.' });
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}

async function deleteShop(req, res, next) {
  try {
    const deleted = await Shop.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Repair shop not found.' });
    }
    res.json({ success: true, message: 'Repair shop deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllShops,
  getShopById,
  createShop,
  updateShop,
  deleteShop
};
