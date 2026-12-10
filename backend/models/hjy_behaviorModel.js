/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
const { hjy_query } = require('../config/hjy_db');

async function hjy_addBehavior(hjy_userId, hjy_movieId, hjy_actionType) {
  await hjy_query(
    'DELETE FROM hjy_behavior WHERE hjy_user_id = ? AND hjy_movie_id = ? AND hjy_action_type = ?',
    [hjy_userId, hjy_movieId, hjy_actionType]
  );
  const hjy_result = await hjy_query(
    'INSERT INTO hjy_behavior (hjy_user_id, hjy_movie_id, hjy_action_type) VALUES (?, ?, ?)',
    [hjy_userId, hjy_movieId, hjy_actionType]
  );
  return { hjy_id: hjy_result.insertId };
}

async function hjy_listUserBehaviors(hjy_userId) {
  return hjy_query(
    `SELECT b.hjy_action_type, b.hjy_created_at, m.hjy_id, m.hjy_title, m.hjy_cover_image, m.hjy_rating,
            c.hjy_name AS hjy_category_name
     FROM hjy_behavior b
     JOIN hjy_movie m ON b.hjy_movie_id = m.hjy_id
     LEFT JOIN hjy_category c ON m.hjy_category_id = c.hjy_id
     WHERE b.hjy_user_id = ? ORDER BY b.hjy_created_at DESC`,
    [hjy_userId]
  );
}

async function hjy_removeBehavior(hjy_userId, hjy_movieId, hjy_actionType) {
  const hjy_result = await hjy_query(
    'DELETE FROM hjy_behavior WHERE hjy_user_id = ? AND hjy_movie_id = ? AND hjy_action_type = ?',
    [hjy_userId, hjy_movieId, hjy_actionType]
  );
  return { hjy_affected: hjy_result.affectedRows };
}

module.exports = { hjy_addBehavior, hjy_removeBehavior, hjy_listUserBehaviors };
