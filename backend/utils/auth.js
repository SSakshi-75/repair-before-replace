const crypto = require('crypto');

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET || process.env.ADMIN_SECRET || 'rbr-access-secret-dev';
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET || 'rbr-refresh-secret-dev';

const ACCESS_TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutes
const REFRESH_TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const ACCESS_COOKIE_NAME = 'rbr_access_token';
const REFRESH_COOKIE_NAME = 'rbr_refresh_token';

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  const parts = String(storedHash || '').split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const expected = Buffer.from(keyHex, 'hex');
  const actual = crypto.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

function signSignedToken(payload, secret, ttlMs) {
  const body = { ...payload, exp: Date.now() + ttlMs };
  const encoded = Buffer.from(JSON.stringify(body)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySignedToken(token, secret) {
  const parts = String(token || '').split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function signAccessToken(payload) {
  return signSignedToken(payload, ACCESS_SECRET, ACCESS_TOKEN_TTL_MS);
}

function signRefreshToken(payload) {
  return signSignedToken(payload, REFRESH_SECRET, REFRESH_TOKEN_TTL_MS);
}

function verifyAccessToken(token) {
  return verifySignedToken(token, ACCESS_SECRET);
}

function verifyRefreshToken(token) {
  return verifySignedToken(token, REFRESH_SECRET);
}

function hashToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex');
}

function getCookieOptions(maxAge) {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
    maxAge
  };
}

function setAuthCookies(res, accessToken, refreshToken) {
  res.cookie(ACCESS_COOKIE_NAME, accessToken, getCookieOptions(ACCESS_TOKEN_TTL_MS));
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, getCookieOptions(REFRESH_TOKEN_TTL_MS));
}

function clearAuthCookies(res) {
  const baseOpts = getCookieOptions(0);
  res.clearCookie(ACCESS_COOKIE_NAME, baseOpts);
  res.clearCookie(REFRESH_COOKIE_NAME, baseOpts);
}

module.exports = {
  ACCESS_COOKIE_NAME,
  REFRESH_COOKIE_NAME,
  hashPassword,
  verifyPassword,
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  hashToken,
  setAuthCookies,
  clearAuthCookies
};
