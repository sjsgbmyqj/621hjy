/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
const { hjy_query } = require('../config/hjy_db');
const { hjy_hashPassword } = require('../config/hjy_auth');

async function hjy_findUserByUsername(hjy_username) {
  const hjy_rows = await hjy_query('SELECT * FROM hjy_user WHERE hjy_username = ?', [hjy_username]);
  return hjy_rows[0] || null;
}

async function hjy_findUserById(hjy_id) {
  const hjy_rows = await hjy_query(
    'SELECT hjy_id, hjy_username, hjy_email, hjy_avatar, hjy_created_at FROM hjy_user WHERE hjy_id = ?',
    [hjy_id]
  );
  return hjy_rows[0] || null;
}

async function hjy_createUser(hjy_username, hjy_password, hjy_email) {
  const hjy_hash = hjy_hashPassword(hjy_password);
  const hjy_result = await hjy_query(
    'INSERT INTO hjy_user (hjy_username, hjy_password, hjy_email) VALUES (?, ?, ?)',
    [hjy_username, hjy_hash, hjy_email || '']
  );
  return { hjy_id: hjy_result.insertId };
}

module.exports = { hjy_findUserByUsername, hjy_findUserById, hjy_createUser };
