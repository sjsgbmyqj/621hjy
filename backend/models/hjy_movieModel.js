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
    // 关键词覆盖：标题、原名、导演、演员、简介、分类名（支持“科幻”“动画”这类类型词）
    hjy_conditions.push('(m.hjy_title LIKE ? OR m.hjy_original_title LIKE ? OR m.hjy_director LIKE ? OR m.hjy_actors LIKE ? OR m.hjy_description LIKE ? OR c.hjy_name LIKE ?)');
    hjy_params.push(hjy_like, hjy_like, hjy_like, hjy_like, hjy_like, hjy_like);
  }
  const hjy_where = hjy_conditions.length ? ' WHERE ' + hjy_conditions.join(' AND ') : '';
  let hjy_order = 'm.hjy_rating DESC';
  if (hjy_sort === 'latest') hjy_order = 'm.hjy_release_date DESC';
  else if (hjy_sort === 'hot') hjy_order = 'm.hjy_rating_count DESC';

  const hjy_totalRows = await hjy_query(
    `SELECT COUNT(*) AS hjy_total FROM hjy_movie m
     LEFT JOIN hjy_category c ON m.hjy_category_id = c.hjy_id${hjy_where}`,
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

/* AI 智能搜索：把大模型解析出的结构化条件拼成参数化 SQL */
async function hjy_smartSearch({
  hjy_kw = '',
  hjy_categoryIds = [],
  hjy_minRating = null,
  hjy_yearFrom = null,
  hjy_yearTo = null,
  hjy_region = '',
  hjy_sort = 'rating',
  hjy_size = 12
}) {
  const hjy_conditions = [];
  const hjy_params = [];

  if (hjy_kw) {
    const hjy_like = `%${hjy_kw}%`;
    hjy_conditions.push('(m.hjy_title LIKE ? OR m.hjy_original_title LIKE ? OR m.hjy_director LIKE ? OR m.hjy_actors LIKE ? OR m.hjy_description LIKE ?)');
    hjy_params.push(hjy_like, hjy_like, hjy_like, hjy_like, hjy_like);
  }
  if (Array.isArray(hjy_categoryIds) && hjy_categoryIds.length) {
    hjy_conditions.push(`m.hjy_category_id IN (${hjy_categoryIds.map(() => '?').join(', ')})`);
    hjy_categoryIds.forEach((hjy_id) => hjy_params.push(Number(hjy_id)));
  }
  if (hjy_minRating !== null && hjy_minRating !== '') {
    hjy_conditions.push('m.hjy_rating >= ?');
    hjy_params.push(Number(hjy_minRating));
  }
  if (hjy_yearFrom) {
    hjy_conditions.push('YEAR(m.hjy_release_date) >= ?');
    hjy_params.push(Number(hjy_yearFrom));
  }
  if (hjy_yearTo) {
    hjy_conditions.push('YEAR(m.hjy_release_date) <= ?');
    hjy_params.push(Number(hjy_yearTo));
  }
  if (hjy_region) {
    hjy_conditions.push('m.hjy_region LIKE ?');
    hjy_params.push(`%${hjy_region}%`);
  }

  const hjy_where = hjy_conditions.length ? ' WHERE ' + hjy_conditions.join(' AND ') : '';
  let hjy_order = 'm.hjy_rating DESC, m.hjy_rating_count DESC';
  if (hjy_sort === 'latest') hjy_order = 'm.hjy_release_date DESC';
  else if (hjy_sort === 'hot') hjy_order = 'm.hjy_rating_count DESC';

  const hjy_totalRows = await hjy_query(
    `SELECT COUNT(*) AS hjy_total FROM hjy_movie m${hjy_where}`,
    hjy_params
  );
  const hjy_list = await hjy_query(
    `SELECT m.*, c.hjy_name AS hjy_category_name FROM hjy_movie m
     LEFT JOIN hjy_category c ON m.hjy_category_id = c.hjy_id
     ${hjy_where} ORDER BY ${hjy_order} LIMIT ?`,
    [...hjy_params, Number(hjy_size)]
  );
  return { hjy_total: hjy_totalRows[0].hjy_total, hjy_list };
}

module.exports = { hjy_listMovies, hjy_getMovieById, hjy_topMovies, hjy_hotMovies, hjy_smartSearch };
