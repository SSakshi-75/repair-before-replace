const Admin = require('../models/Admin');
const Repair = require('../models/Repair');
const Shop = require('../models/Shop');
const Category = require('../models/Category');
const ContactMessage = require('../models/ContactMessage');
const {
  REFRESH_COOKIE_NAME,
  hashPassword,
  verifyPassword,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  hashToken,
  setAuthCookies,
  clearAuthCookies
} = require('../utils/auth');

async function login(req, res, next) {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const admin = await Admin.findOne({ email });
    if (!admin || !verifyPassword(password, admin.passwordHash)) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const tokenPayload = { id: admin._id.toString(), email: admin.email, role: admin.role };
    const accessToken = signAccessToken(tokenPayload);
    const refreshToken = signRefreshToken(tokenPayload);

    admin.refreshTokenHash = hashToken(refreshToken);
    await admin.save();

    setAuthCookies(res, accessToken, refreshToken);

    res.json({
      success: true,
      accessToken,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (err) {
    next(err);
  }
}

async function createAdminRecord(req, res, next) {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!name || !email || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Name, valid email, and password (min 6 chars) are required.'
      });
    }

    const duplicate = await Admin.findOne({ email });
    if (duplicate) {
      return res.status(409).json({ success: false, message: 'Admin email already exists.' });
    }

    const admin = await Admin.create({
      name,
      email,
      passwordHash: hashPassword(password),
      role: 'admin'
    });

    res.status(201).json({
      success: true,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role }
    });
  } catch (err) {
    next(err);
  }
}

async function refreshToken(req, res, next) {
  try {
    const token = req.cookies?.[REFRESH_COOKIE_NAME] || req.body?.refreshToken || '';
    if (!token) {
      return res.status(401).json({ success: false, message: 'Refresh token missing.' });
    }

    const payload = verifyRefreshToken(token);
    if (!payload) {
      clearAuthCookies(res);
      return res.status(401).json({ success: false, message: 'Invalid or expired refresh token.' });
    }

    const admin = await Admin.findById(payload.id);
    if (!admin || !admin.refreshTokenHash || admin.refreshTokenHash !== hashToken(token)) {
      clearAuthCookies(res);
      return res.status(401).json({ success: false, message: 'Refresh token revoked.' });
    }

    const newPayload = { id: admin._id.toString(), email: admin.email, role: admin.role };
    const newAccessToken = signAccessToken(newPayload);
    const newRefreshToken = signRefreshToken(newPayload);

    admin.refreshTokenHash = hashToken(newRefreshToken);
    await admin.save();

    setAuthCookies(res, newAccessToken, newRefreshToken);
    res.json({ success: true, accessToken: newAccessToken });
  } catch (err) {
    next(err);
  }
}

async function logout(req, res, next) {
  try {
    const token = req.cookies?.[REFRESH_COOKIE_NAME] || '';
    if (token) {
      const payload = verifyRefreshToken(token);
      if (payload?.id) {
        await Admin.findByIdAndUpdate(payload.id, { refreshTokenHash: null });
      }
    }
    clearAuthCookies(res);
    res.json({ success: true, message: 'Logged out successfully.' });
  } catch (err) {
    next(err);
  }
}

async function getMe(req, res, next) {
  try {
    const admin = await Admin.findById(req.admin.id).select('-passwordHash -refreshTokenHash');
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin not found.' });
    }
    res.json({ success: true, admin });
  } catch (err) {
    next(err);
  }
}

async function getOverview(req, res, next) {
  try {
    const [totalRepairs, totalShops, totalCategories, totalMessages, unreadMessages, repairs] =
      await Promise.all([
        Repair.countDocuments(),
        Shop.countDocuments(),
        Category.countDocuments(),
        ContactMessage.countDocuments(),
        ContactMessage.countDocuments({ status: 'new' }),
        Repair.find().select('category difficulty minCost')
      ]);

    const difficultyBreakdown = {
      Easy: repairs.filter((r) => r.difficulty === 'Easy').length,
      Medium: repairs.filter((r) => r.difficulty === 'Medium').length,
      Advanced: repairs.filter((r) => r.difficulty === 'Advanced').length
    };

    const avgMinCost = repairs.length
      ? Math.round(repairs.reduce((sum, r) => sum + (r.minCost || 0), 0) / repairs.length)
      : 0;

    res.json({
      success: true,
      stats: {
        totalRepairs,
        totalShops,
        totalCategories,
        totalMessages,
        unreadMessages,
        avgMinCost,
        difficultyBreakdown
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  login,
  createAdminRecord,
  refreshToken,
  logout,
  getMe,
  getOverview
};
