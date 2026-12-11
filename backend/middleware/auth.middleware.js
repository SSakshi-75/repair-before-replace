const { ACCESS_COOKIE_NAME, verifyAccessToken } = require('../utils/auth');

function requireAdmin(req, res, next) {
  const cookieToken = req.cookies?.[ACCESS_COOKIE_NAME] || '';
  const header = req.headers.authorization || '';
  const bearerToken = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  const token = cookieToken || bearerToken;

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access token required.' });
  }

  const payload = verifyAccessToken(token);
  if (!payload) {
    return res.status(401).json({ success: false, message: 'Invalid or expired access token.' });
  }

  req.admin = payload;
  next();
}

module.exports = { requireAdmin };
