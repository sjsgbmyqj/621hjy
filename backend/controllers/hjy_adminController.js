/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
const hjy_adminModel = require('../models/hjy_adminModel');

async function hjy_statOverview(hjy_req, hjy_res) {
  try {
    const hjy_data = await hjy_adminModel.hjy_statOverview();
    hjy_res.json({ code: 0, msg: '获取统计数据成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_admin：统计失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取统计失败：' + hjy_error.message, data: {} });
  }
}

/* ---------- 电影 ---------- */
async function hjy_listMovies(hjy_req, hjy_res) {
  try {
    const hjy_page = Number(hjy_req.query.page) || 1;
    const hjy_size = Number(hjy_req.query.size) || 10;
    const hjy_kw = hjy_req.query.kw || null;
    const hjy_categoryId = hjy_req.query.categoryId ? Number(hjy_req.query.categoryId) : null;
    const hjy_data = await hjy_adminModel.hjy_adminListMovies({ page: hjy_page, size: hjy_size, kw: hjy_kw, categoryId: hjy_categoryId });
    hjy_res.json({ code: 0, msg: '获取电影列表成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_admin：电影列表失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取电影列表失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_addMovie(hjy_req, hjy_res) {
  try {
    const hjy_body = hjy_req.body || {};
    if (!hjy_body.hjy_title || !hjy_body.hjy_category_id) {
      hjy_res.status(400).json({ code: 1, msg: '标题与分类为必填项', data: {} });
      return;
    }
    await hjy_adminModel.hjy_adminAddMovie(hjy_body);
    hjy_res.json({ code: 0, msg: '新增电影成功', data: {} });
  } catch (hjy_error) {
    console.error('hjy_admin：新增电影失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '新增电影失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_updateMovie(hjy_req, hjy_res) {
  try {
    const hjy_id = Number(hjy_req.params.id);
    await hjy_adminModel.hjy_adminUpdateMovie(hjy_id, hjy_req.body || {});
    hjy_res.json({ code: 0, msg: '修改电影成功', data: {} });
  } catch (hjy_error) {
    console.error('hjy_admin：修改电影失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '修改电影失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_deleteMovie(hjy_req, hjy_res) {
  try {
    const hjy_id = Number(hjy_req.params.id);
    await hjy_adminModel.hjy_adminDeleteMovie(hjy_id);
    hjy_res.json({ code: 0, msg: '删除电影成功', data: {} });
  } catch (hjy_error) {
    console.error('hjy_admin：删除电影失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '删除电影失败：' + hjy_error.message, data: {} });
  }
}

/* ---------- 分类 ---------- */
async function hjy_listCategories(hjy_req, hjy_res) {
  try {
    const hjy_page = Number(hjy_req.query.page) || 1;
    const hjy_size = Number(hjy_req.query.size) || 10;
    const hjy_kw = hjy_req.query.kw || null;
    const hjy_data = await hjy_adminModel.hjy_adminListCategories({ page: hjy_page, size: hjy_size, kw: hjy_kw });
    hjy_res.json({ code: 0, msg: '获取分类成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_admin：分类列表失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取分类失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_addCategory(hjy_req, hjy_res) {
  try {
    const hjy_name = String(hjy_req.body.hjy_name || '').trim();
    if (!hjy_name) {
      hjy_res.status(400).json({ code: 1, msg: '分类名称不能为空', data: {} });
      return;
    }
    await hjy_adminModel.hjy_adminAddCategory(hjy_name);
    hjy_res.json({ code: 0, msg: '新增分类成功', data: {} });
  } catch (hjy_error) {
    console.error('hjy_admin：新增分类失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '新增分类失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_updateCategory(hjy_req, hjy_res) {
  try {
    const hjy_id = Number(hjy_req.params.id);
    const hjy_name = String(hjy_req.body.hjy_name || '').trim();
    await hjy_adminModel.hjy_adminUpdateCategory(hjy_id, hjy_name);
    hjy_res.json({ code: 0, msg: '修改分类成功', data: {} });
  } catch (hjy_error) {
    console.error('hjy_admin：修改分类失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '修改分类失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_deleteCategory(hjy_req, hjy_res) {
  try {
    const hjy_id = Number(hjy_req.params.id);
    await hjy_adminModel.hjy_adminDeleteCategory(hjy_id);
    hjy_res.json({ code: 0, msg: '删除分类成功', data: {} });
  } catch (hjy_error) {
    console.error('hjy_admin：删除分类失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '删除分类失败：' + hjy_error.message, data: {} });
  }
}

/* ---------- 用户 ---------- */
async function hjy_listUsers(hjy_req, hjy_res) {
  try {
    const hjy_page = Number(hjy_req.query.page) || 1;
    const hjy_size = Number(hjy_req.query.size) || 10;
    const hjy_kw = hjy_req.query.kw || null;
    const hjy_data = await hjy_adminModel.hjy_adminListUsers({ page: hjy_page, size: hjy_size, kw: hjy_kw });
    hjy_res.json({ code: 0, msg: '获取用户列表成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_admin：用户列表失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取用户列表失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_deleteUser(hjy_req, hjy_res) {
  try {
    const hjy_id = Number(hjy_req.params.id);
    await hjy_adminModel.hjy_adminDeleteUser(hjy_id);
    hjy_res.json({ code: 0, msg: '删除用户成功', data: {} });
  } catch (hjy_error) {
    console.error('hjy_admin：删除用户失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '删除用户失败：' + hjy_error.message, data: {} });
  }
}

/* ---------- 评论 ---------- */
async function hjy_listComments(hjy_req, hjy_res) {
  try {
    const hjy_page = Number(hjy_req.query.page) || 1;
    const hjy_size = Number(hjy_req.query.size) || 10;
    const hjy_kw = hjy_req.query.kw || null;
    const hjy_data = await hjy_adminModel.hjy_adminListComments({ page: hjy_page, size: hjy_size, kw: hjy_kw });
    hjy_res.json({ code: 0, msg: '获取评论列表成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_admin：评论列表失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取评论列表失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_deleteComment(hjy_req, hjy_res) {
  try {
    const hjy_id = Number(hjy_req.params.id);
    await hjy_adminModel.hjy_adminDeleteComment(hjy_id);
    hjy_res.json({ code: 0, msg: '删除评论成功', data: {} });
  } catch (hjy_error) {
    console.error('hjy_admin：删除评论失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '删除评论失败：' + hjy_error.message, data: {} });
  }
}

module.exports = {
  hjy_statOverview,
  hjy_listMovies, hjy_addMovie, hjy_updateMovie, hjy_deleteMovie,
  hjy_listCategories, hjy_addCategory, hjy_updateCategory, hjy_deleteCategory,
  hjy_listUsers, hjy_deleteUser,
  hjy_listComments, hjy_deleteComment
};
