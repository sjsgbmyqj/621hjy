/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 * 密码加密（scrypt）与 token 签发/校验（HMAC-SHA256，JWT 结构）
 */
const crypto = require('crypto');

const HJY_TOKEN_SECRET = process.env.HJY_TOKEN_SECRET || 'hjy-secret-24001010621';
const HJY_TOKEN_EXPIRE_MS = 7 * 24 * 60 * 60 * 1000; // 7 天

function hjy_hashPassword(hjy_plain) {
  const hjy_salt = crypto.randomBytes(16).toString('hex');
  const hjy_hash = crypto.scryptSync(hjy_plain, hjy_salt, 64).toString('hex');
  return `${hjy_salt}:${hjy_hash}`;
}

function hjy_verifyPassword(hjy_plain, hjy_stored) {
  if (!hjy_stored || hjy_stored.indexOf(':') === -1) return false;
  const hjy_parts = hjy_stored.split(':');
  const hjy_salt = hjy_parts[0];
  const hjy_hash = hjy_parts[1];
  const hjy_calc = crypto.scryptSync(hjy_plain, hjy_salt, 64);
  const hjy_given = Buffer.from(hjy_hash, 'hex');
  return hjy_calc.length === hjy_given.length && crypto.timingSafeEqual(hjy_calc, hjy_given);
}

function hjy_signToken(hjy_payload) {
  const hjy_header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const hjy_body = Buffer.from(JSON.stringify(hjy_payload)).toString('base64url');
  const hjy_sig = crypto.createHmac('sha256', HJY_TOKEN_SECRET)
    .update(`${hjy_header}.${hjy_body}`).digest('base64url');
  return `${hjy_header}.${hjy_body}.${hjy_sig}`;
}

function hjy_verifyToken(hjy_token) {
  if (!hjy_token) return null;
  const hjy_parts = hjy_token.split('.');
  if (hjy_parts.length !== 3) return null;
  const hjy_header = hjy_parts[0];
  const hjy_body = hjy_parts[1];
  const hjy_sig = hjy_parts[2];
  const hjy_expect = crypto.createHmac('sha256', HJY_TOKEN_SECRET)
    .update(`${hjy_header}.${hjy_body}`).digest('base64url');
  const hjy_a = Buffer.from(hjy_sig);
  const hjy_b = Buffer.from(hjy_expect);
  if (hjy_a.length !== hjy_b.length || !crypto.timingSafeEqual(hjy_a, hjy_b)) return null;
  try {
    const hjy_payload = JSON.parse(Buffer.from(hjy_body, 'base64url').toString());
    if (hjy_payload.hjy_exp && Date.now() > hjy_payload.hjy_exp) return null;
    return hjy_payload;
  } catch (hjy_error) {
    return null;
  }
}

function hjy_createToken(hjy_user) {
  return hjy_signToken({
    hjy_user_id: hjy_user.hjy_id,
    hjy_username: hjy_user.hjy_username,
    hjy_exp: Date.now() + HJY_TOKEN_EXPIRE_MS
  });
}

module.exports = { hjy_hashPassword, hjy_verifyPassword, hjy_createToken, hjy_verifyToken };
