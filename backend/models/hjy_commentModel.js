/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
const { hjy_query } = require('../config/hjy_db');

async function hjy_listCommentsByMovie(hjy_movieId) {
  return hjy_query(
    `SELECT c.*, u.hjy_username FROM hjy_comment c
     LEFT JOIN hjy_user u ON c.hjy_user_id = u.hjy_id
     WHERE c.hjy_movie_id = ? ORDER BY c.hjy_created_at DESC`,
    [hjy_movieId]
  );
}

async function hjy_addComment(hjy_movieId, hjy_userId, hjy_content, hjy_rating) {
  const hjy_result = await hjy_query(
    'INSERT INTO hjy_comment (hjy_movie_id, hjy_user_id, hjy_content, hjy_rating) VALUES (?, ?, ?, ?)',
    [hjy_movieId, hjy_userId, hjy_content, hjy_rating || 5]
  );
  return { hjy_id: hjy_result.insertId };
}

module.exports = { hjy_listCommentsByMovie, hjy_addComment };
