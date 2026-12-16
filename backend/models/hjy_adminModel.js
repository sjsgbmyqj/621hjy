/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 * 后台管理：统计 + 电影/分类/用户/评论 四实体 CRUD（含搜索、分页）
 */
const { hjy_query } = require('../config/hjy_db');
const { hjy_hashPassword } = require('../config/hjy_auth');

/* ---------------- 统计 ---------------- */
async function hjy_statOverview() {
  const hjy_countRows = await hjy_query(
    `SELECT
      (SELECT COUNT(*) FROM hjy_movie) AS movie,
      (SELECT COUNT(*) FROM hjy_category) AS category,
      (SELECT COUNT(*) FROM hjy_user) AS user,
      (SELECT COUNT(*) FROM hjy_comment) AS comment,
      (SELECT COUNT(*) FROM hjy_behavior) AS behavior`
  );
  const hjy_categoryDist = await hjy_query(
    `SELECT c.hjy_name AS name, COUNT(m.hjy_id) AS value
     FROM hjy_category c LEFT JOIN hjy_movie m ON m.hjy_category_id = c.hjy_id
     GROUP BY c.hjy_id, c.hjy_name ORDER BY value DESC`
  );
  const hjy_weekRows = await hjy_query(
    `SELECT DATE_FORMAT(hjy_created_at, '%m-%d') AS date, COUNT(*) AS value
     FROM hjy_movie WHERE hjy_created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
     GROUP BY DATE_FORMAT(hjy_created_at, '%m-%d')`
  );
  // 近 7 天日期骨架：无新增记录的日期补 0，避免折线图因空数组而空白
  const hjy_dayRows = await hjy_query(
    `SELECT DATE_FORMAT(DATE_SUB(CURDATE(), INTERVAL d.n DAY), '%m-%d') AS date
     FROM (SELECT 0 AS n UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3
           UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6) d
     ORDER BY d.n DESC`
  );
  const hjy_weekMap = new Map(hjy_weekRows.map((hjy_row) => [hjy_row.date, Number(hjy_row.value)]));
  const hjy_weekNew = hjy_dayRows.map((hjy_row) => ({
    date: hjy_row.date,
    value: hjy_weekMap.get(hjy_row.date) || 0
  }));
  return { hjy_total: hjy_countRows[0], hjy_categoryDist, hjy_weekNew };
}

/* ---------------- 电影 ---------------- */
async function hjy_adminListMovies({ page = 1, size = 10, kw = null, categoryId = null }) {
  const hjy_offset = (Number(page) - 1) * Number(size);
  const hjy_conds = [];
  const hjy_params = [];
  if (kw) {
    hjy_conds.push('(m.hjy_title LIKE ? OR m.hjy_director LIKE ?)');
    hjy_params.push(`%${kw}%`, `%${kw}%`);
  }
  if (categoryId) {
    hjy_conds.push('m.hjy_category_id = ?');
    hjy_params.push(Number(categoryId));
  }
  const hjy_where = hjy_conds.length ? ' WHERE ' + hjy_conds.join(' AND ') : '';
  const hjy_totalRows = await hjy_query(`SELECT COUNT(*) AS t FROM hjy_movie m${hjy_where}`, hjy_params);
  const hjy_list = await hjy_query(
    `SELECT m.*, c.hjy_name AS hjy_category_name FROM hjy_movie m
     LEFT JOIN hjy_category c ON m.hjy_category_id = c.hjy_id
     ${hjy_where} ORDER BY m.hjy_id DESC LIMIT ? OFFSET ?`,
    [...hjy_params, Number(size), hjy_offset]
  );
  return { total: hjy_totalRows[0].t, list: hjy_list };
}

async function hjy_adminAddMovie(d) {
  const hjy_result = await hjy_query(
    `INSERT INTO hjy_movie (hjy_title, hjy_original_title, hjy_category_id, hjy_director, hjy_actors,
      hjy_region, hjy_language, hjy_release_date, hjy_duration, hjy_rating, hjy_rating_count,
      hjy_description, hjy_cover_image, hjy_is_hot)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      d.hjy_title, d.hjy_original_title || '', d.hjy_category_id, d.hjy_director || '', d.hjy_actors || '',
      d.hjy_region || '', d.hjy_language || '', d.hjy_release_date || null, d.hjy_duration || null,
      d.hjy_rating || 0, d.hjy_rating_count || 0, d.hjy_description || '', d.hjy_cover_image || '', d.hjy_is_hot || 0
    ]
  );
  return { id: hjy_result.insertId };
}

async function hjy_adminUpdateMovie(id, d) {
  await hjy_query(
    `UPDATE hjy_movie SET hjy_title=?, hjy_original_title=?, hjy_category_id=?, hjy_director=?, hjy_actors=?,
      hjy_region=?, hjy_language=?, hjy_release_date=?, hjy_duration=?, hjy_rating=?, hjy_rating_count=?,
      hjy_description=?, hjy_cover_image=?, hjy_is_hot=? WHERE hjy_id=?`,
    [
      d.hjy_title, d.hjy_original_title || '', d.hjy_category_id, d.hjy_director || '', d.hjy_actors || '',
      d.hjy_region || '', d.hjy_language || '', d.hjy_release_date || null, d.hjy_duration || null,
      d.hjy_rating || 0, d.hjy_rating_count || 0, d.hjy_description || '', d.hjy_cover_image || '', d.hjy_is_hot || 0, id
    ]
  );
}

async function hjy_adminDeleteMovie(id) {
  await hjy_query('DELETE FROM hjy_comment WHERE hjy_movie_id = ?', [id]);
  await hjy_query('DELETE FROM hjy_behavior WHERE hjy_movie_id = ?', [id]);
  await hjy_query('DELETE FROM hjy_movie WHERE hjy_id = ?', [id]);
}

/* ---------------- 分类 ---------------- */
async function hjy_adminListCategories({ page = 1, size = 10, kw = null }) {
  const hjy_offset = (Number(page) - 1) * Number(size);
  const hjy_where = kw ? ' WHERE hjy_name LIKE ?' : '';
  const hjy_params = kw ? [`%${kw}%`] : [];
  const hjy_totalRows = await hjy_query(`SELECT COUNT(*) AS t FROM hjy_category${hjy_where}`, hjy_params);
  const hjy_list = await hjy_query(
    `SELECT * FROM hjy_category${hjy_where} ORDER BY hjy_id ASC LIMIT ? OFFSET ?`,
    [...hjy_params, Number(size), hjy_offset]
  );
  return { total: hjy_totalRows[0].t, list: hjy_list };
}

async function hjy_adminAddCategory(name) {
  const hjy_result = await hjy_query('INSERT INTO hjy_category (hjy_name) VALUES (?)', [name]);
  return { id: hjy_result.insertId };
}

async function hjy_adminUpdateCategory(id, name) {
  await hjy_query('UPDATE hjy_category SET hjy_name = ? WHERE hjy_id = ?', [name, id]);
}

async function hjy_adminDeleteCategory(id) {
  const hjy_used = await hjy_query('SELECT COUNT(*) AS t FROM hjy_movie WHERE hjy_category_id = ?', [id]);
  if (hjy_used[0].t > 0) {
    const hjy_error = new Error('该分类下存在电影，无法删除');
    hjy_error.hjy_code = 1;
    throw hjy_error;
  }
  await hjy_query('DELETE FROM hjy_category WHERE hjy_id = ?', [id]);
}

/* ---------------- 用户 ---------------- */
async function hjy_adminListUsers({ page = 1, size = 10, kw = null }) {
  const hjy_offset = (Number(page) - 1) * Number(size);
  const hjy_where = kw ? ' WHERE hjy_username LIKE ? OR hjy_email LIKE ?' : '';
  const hjy_params = kw ? [`%${kw}%`, `%${kw}%`] : [];
  const hjy_totalRows = await hjy_query(`SELECT COUNT(*) AS t FROM hjy_user${hjy_where}`, hjy_params);
  const hjy_list = await hjy_query(
    `SELECT hjy_id, hjy_username, hjy_email, hjy_avatar, hjy_created_at FROM hjy_user
     ${hjy_where} ORDER BY hjy_id DESC LIMIT ? OFFSET ?`,
    [...hjy_params, Number(size), hjy_offset]
  );
  return { total: hjy_totalRows[0].t, list: hjy_list };
}

async function hjy_adminAddUser(data) {
  const hjy_same = await hjy_query('SELECT hjy_id FROM hjy_user WHERE hjy_username = ?', [data.hjy_username]);
  if (hjy_same.length) {
    const hjy_error = new Error('用户名已存在');
    hjy_error.hjy_code = 1;
    throw hjy_error;
  }
  const hjy_result = await hjy_query(
    'INSERT INTO hjy_user (hjy_username, hjy_password, hjy_email) VALUES (?, ?, ?)',
    [data.hjy_username, hjy_hashPassword(data.hjy_password), data.hjy_email || null]
  );
  return { id: hjy_result.insertId };
}

async function hjy_adminUpdateUser(id, data) {
  const hjy_same = await hjy_query(
    'SELECT hjy_id FROM hjy_user WHERE hjy_username = ? AND hjy_id <> ?',
    [data.hjy_username, id]
  );
  if (hjy_same.length) {
    const hjy_error = new Error('用户名已存在');
    hjy_error.hjy_code = 1;
    throw hjy_error;
  }
  await hjy_query(
    'UPDATE hjy_user SET hjy_username = ?, hjy_email = ? WHERE hjy_id = ?',
    [data.hjy_username, data.hjy_email || null, id]
  );
}

async function hjy_adminDeleteUser(id) {
  await hjy_query('DELETE FROM hjy_comment WHERE hjy_user_id = ?', [id]);
  await hjy_query('DELETE FROM hjy_behavior WHERE hjy_user_id = ?', [id]);
  await hjy_query('DELETE FROM hjy_user WHERE hjy_id = ?', [id]);
}

/* ---------------- 评论 ---------------- */
async function hjy_adminListComments({ page = 1, size = 10, kw = null }) {
  const hjy_offset = (Number(page) - 1) * Number(size);
  const hjy_where = kw ? ' WHERE c.hjy_content LIKE ?' : '';
  const hjy_params = kw ? [`%${kw}%`] : [];
  const hjy_totalRows = await hjy_query(`SELECT COUNT(*) AS t FROM hjy_comment c${hjy_where}`, hjy_params);
  const hjy_list = await hjy_query(
    `SELECT c.*, u.hjy_username, m.hjy_title FROM hjy_comment c
     LEFT JOIN hjy_user u ON c.hjy_user_id = u.hjy_id
     LEFT JOIN hjy_movie m ON c.hjy_movie_id = m.hjy_id
     ${hjy_where} ORDER BY c.hjy_id DESC LIMIT ? OFFSET ?`,
    [...hjy_params, Number(size), hjy_offset]
  );
  return { total: hjy_totalRows[0].t, list: hjy_list };
}

async function hjy_adminAddComment(d) {
  const hjy_result = await hjy_query(
    'INSERT INTO hjy_comment (hjy_movie_id, hjy_user_id, hjy_content, hjy_rating) VALUES (?, ?, ?, ?)',
    [Number(d.hjy_movie_id), Number(d.hjy_user_id), d.hjy_content, Number(d.hjy_rating) || 5]
  );
  return { id: hjy_result.insertId };
}

async function hjy_adminUpdateComment(id, d) {
  await hjy_query(
    'UPDATE hjy_comment SET hjy_movie_id = ?, hjy_user_id = ?, hjy_content = ?, hjy_rating = ? WHERE hjy_id = ?',
    [Number(d.hjy_movie_id), Number(d.hjy_user_id), d.hjy_content, Number(d.hjy_rating) || 5, id]
  );
}

async function hjy_adminDeleteComment(id) {
  await hjy_query('DELETE FROM hjy_comment WHERE hjy_id = ?', [id]);
}

module.exports = {
  hjy_statOverview,
  hjy_adminListMovies, hjy_adminAddMovie, hjy_adminUpdateMovie, hjy_adminDeleteMovie,
  hjy_adminListCategories, hjy_adminAddCategory, hjy_adminUpdateCategory, hjy_adminDeleteCategory,
  hjy_adminListUsers, hjy_adminAddUser, hjy_adminUpdateUser, hjy_adminDeleteUser,
  hjy_adminListComments, hjy_adminAddComment, hjy_adminUpdateComment, hjy_adminDeleteComment
};
