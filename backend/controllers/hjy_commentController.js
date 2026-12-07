/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
const hjy_commentModel = require('../models/hjy_commentModel');

async function hjy_list(hjy_req, hjy_res) {
  try {
    const hjy_movieId = Number(hjy_req.query.movieId);
    if (!hjy_movieId) {
      hjy_res.status(400).json({ code: 1, msg: '缺少 movieId', data: {} });
      return;
    }
    const hjy_data = await hjy_commentModel.hjy_listCommentsByMovie(hjy_movieId);
    hjy_res.json({ code: 0, msg: '获取评论成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_comment：列表失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取评论失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_add(hjy_req, hjy_res) {
  try {
    const hjy_movieId = Number(hjy_req.body.hjy_movieId);
    const hjy_content = String(hjy_req.body.hjy_content || '').trim();
    const hjy_rating = Number(hjy_req.body.hjy_rating) || 5;
    if (!hjy_movieId || !hjy_content) {
      hjy_res.status(400).json({ code: 1, msg: '评论内容不能为空', data: {} });
      return;
    }
    await hjy_commentModel.hjy_addComment(hjy_movieId, hjy_req.hjy_user.hjy_user_id, hjy_content, hjy_rating);
    console.log('hjy_comment：发表成功', { movieId: hjy_movieId });
    hjy_res.json({ code: 0, msg: '评论发表成功', data: {} });
  } catch (hjy_error) {
    console.error('hjy_comment：发表失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '评论发表失败：' + hjy_error.message, data: {} });
  }
}

module.exports = { hjy_list, hjy_add };
