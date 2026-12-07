/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
const hjy_movieModel = require('../models/hjy_movieModel');
const hjy_categoryModel = require('../models/hjy_categoryModel');
const hjy_recommendModel = require('../models/hjy_recommendModel');

async function hjy_list(hjy_req, hjy_res) {
  try {
    const hjy_page = Number(hjy_req.query.page) || 1;
    const hjy_size = Number(hjy_req.query.size) || 12;
    const hjy_categoryId = hjy_req.query.categoryId ? Number(hjy_req.query.categoryId) : null;
    const hjy_sort = hjy_req.query.sort || 'rating';
    const hjy_data = await hjy_movieModel.hjy_listMovies({
      hjy_page, hjy_size, hjy_categoryId, hjy_sort
    });
    console.log('hjy_movie：列表响应', { page: hjy_page, size: hjy_size, total: hjy_data.hjy_total });
    hjy_res.json({ code: 0, msg: '获取电影列表成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_movie：列表失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取电影列表失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_detail(hjy_req, hjy_res) {
  try {
    const hjy_id = Number(hjy_req.query.id);
    if (!hjy_id) {
      hjy_res.status(400).json({ code: 1, msg: '缺少电影 id', data: {} });
      return;
    }
    const hjy_movie = await hjy_movieModel.hjy_getMovieById(hjy_id);
    if (!hjy_movie) {
      hjy_res.status(404).json({ code: 1, msg: '电影不存在', data: {} });
      return;
    }
    console.log('hjy_movie：详情响应', { id: hjy_id, title: hjy_movie.hjy_title });
    hjy_res.json({ code: 0, msg: '获取电影详情成功', data: hjy_movie });
  } catch (hjy_error) {
    console.error('hjy_movie：详情失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取电影详情失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_search(hjy_req, hjy_res) {
  try {
    const hjy_kw = String(hjy_req.query.kw || '').trim();
    const hjy_page = Number(hjy_req.query.page) || 1;
    const hjy_size = Number(hjy_req.query.size) || 12;
    if (!hjy_kw) {
      hjy_res.status(400).json({ code: 1, msg: '请输入搜索关键词', data: {} });
      return;
    }
    const hjy_data = await hjy_movieModel.hjy_listMovies({ hjy_page, hjy_size, hjy_kw });
    console.log('hjy_movie：搜索响应', { kw: hjy_kw, total: hjy_data.hjy_total });
    hjy_res.json({ code: 0, msg: '搜索成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_movie：搜索失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '搜索失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_top250(hjy_req, hjy_res) {
  try {
    const hjy_data = await hjy_movieModel.hjy_topMovies(100);
    console.log('hjy_movie：排行榜响应', { count: hjy_data.length });
    hjy_res.json({ code: 0, msg: '获取排行榜成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_movie：排行榜失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取排行榜失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_hot(hjy_req, hjy_res) {
  try {
    const hjy_data = await hjy_movieModel.hjy_hotMovies(8);
    hjy_res.json({ code: 0, msg: '获取热映电影成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_movie：热映失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取热映电影失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_categories(hjy_req, hjy_res) {
  try {
    const hjy_data = await hjy_categoryModel.hjy_listCategories();
    hjy_res.json({ code: 0, msg: '获取分类成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_category：列表失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取分类失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_recommend(hjy_req, hjy_res) {
  try {
    const hjy_userId = Number(hjy_req.query.userId) || 0;
    const hjy_size = Number(hjy_req.query.size) || 10;
    const hjy_data = await hjy_recommendModel.hjy_recommend(hjy_userId, hjy_size);
    console.log('hjy_movie：推荐响应', { userId: hjy_userId, count: hjy_data.length });
    hjy_res.json({ code: 0, msg: '获取个性化推荐成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_movie：推荐失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取推荐失败：' + hjy_error.message, data: {} });
  }
}

module.exports = { hjy_list, hjy_detail, hjy_search, hjy_top250, hjy_hot, hjy_categories, hjy_recommend };
