const express = require('express');
const Admin = require('../models/Admin');
const adminController = require('../controllers/admin.controller');
const { requireAdmin } = require('../middleware/auth.middleware');
const { loginRateLimiter } = require('../middleware/security.middleware');

const router = express.Router();

// Open only for first admin setup; protected once an admin exists
const registerGuard = async (req, res, next) => {
  const count = await Admin.countDocuments();
  return count > 0 ? requireAdmin(req, res, next) : next();
};

router.post('/login', loginRateLimiter, adminController.login);
router.post('/register', registerGuard, adminController.createAdminRecord);
router.post('/refresh', adminController.refreshToken);
router.post('/logout', adminController.logout);
router.get('/me', requireAdmin, adminController.getMe);
router.get('/overview', requireAdmin, adminController.getOverview);

module.exports = router;
