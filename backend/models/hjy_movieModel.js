/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
const { hjy_query } = require('../config/hjy_db');

async function hjy_listMovies({ hjy_page = 1, hjy_size = 10, hjy_categoryId = null, hjy_kw = null, hjy_sort = 'rating' }) {
  const hjy_offset = (Number(hjy_page) - 1) * Number(hjy_size);
  const hjy_conditions = [];
  const hjy_params = [];
  if (hjy_categoryId) {
    hjy_conditions.push('m.hjy_category_id = ?');
    hjy_params.push(Number(hjy_categoryId));
  }
  if (hjy_kw) {
    const hjy_like = `%${hjy_kw}%`;
    hjy_conditions.push('(m.hjy_title LIKE ? OR m.hjy_director LIKE ? OR m.hjy_actors LIKE ?)');
    hjy_params.push(hjy_like, hjy_like, hjy_like);
  }
  const hjy_where = hjy_conditions.length ? ' WHERE ' + hjy_conditions.join(' AND ') : '';
  let hjy_order = 'm.hjy_rating DESC';
  if (hjy_sort === 'latest') hjy_order = 'm.hjy_release_date DESC';
  else if (hjy_sort === 'hot') hjy_order = 'm.hjy_rating_count DESC';

  const hjy_totalRows = await hjy_query(
    `SELECT COUNT(*) AS hjy_total FROM hjy_movie m${hjy_where}`,
    hjy_params
  );
  const hjy_list = await hjy_query(
    `SELECT m.*, c.hjy_name AS hjy_category_name FROM hjy_movie m
     LEFT JOIN hjy_category c ON m.hjy_category_id = c.hjy_id
     ${hjy_where} ORDER BY ${hjy_order} LIMIT ? OFFSET ?`,
    [...hjy_params, Number(hjy_size), hjy_offset]
  );
  return { hjy_total: hjy_totalRows[0].hjy_total, hjy_list };
}

async function hjy_getMovieById(hjy_id) {
  const hjy_rows = await hjy_query(
    `SELECT m.*, c.hjy_name AS hjy_category_name FROM hjy_movie m
     LEFT JOIN hjy_category c ON m.hjy_category_id = c.hjy_id WHERE m.hjy_id = ?`,
    [hjy_id]
  );
  return hjy_rows[0] || null;
}

async function hjy_topMovies(hjy_limit = 50) {
  return hjy_query(
    `SELECT m.*, c.hjy_name AS hjy_category_name FROM hjy_movie m
     LEFT JOIN hjy_category c ON m.hjy_category_id = c.hjy_id
     ORDER BY m.hjy_rating DESC, m.hjy_rating_count DESC LIMIT ?`,
    [hjy_limit]
  );
}

async function hjy_hotMovies(hjy_limit = 8) {
  return hjy_query(
    `SELECT m.*, c.hjy_name AS hjy_category_name FROM hjy_movie m
     LEFT JOIN hjy_category c ON m.hjy_category_id = c.hjy_id
     WHERE m.hjy_is_hot = 1 ORDER BY m.hjy_rating DESC LIMIT ?`,
    [hjy_limit]
  );
}

module.exports = { hjy_listMovies, hjy_getMovieById, hjy_topMovies, hjy_hotMovies };
