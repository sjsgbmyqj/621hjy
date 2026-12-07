/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 * AI 影评助手：后端代理调用 DeepSeek，密钥不暴露前端
 */
const hjy_movieModel = require('../models/hjy_movieModel');

function hjy_buildContext(hjy_movie) {
  return [
    `电影名称：${hjy_movie.hjy_title || ''}`,
    `类型：${hjy_movie.hjy_category_name || ''}`,
    `导演：${hjy_movie.hjy_director || ''}`,
    `主演：${hjy_movie.hjy_actors || ''}`,
    `地区：${hjy_movie.hjy_region || ''}`,
    `上映时间：${hjy_movie.hjy_release_date || ''}`,
    `豆瓣评分：${hjy_movie.hjy_rating || ''}`,
    `简介：${hjy_movie.hjy_description || ''}`
  ].join('\n');
}

async function hjy_callLLM(hjy_messages) {
  const hjy_base = (process.env.LLM_BASE_URL || 'https://api.qnaigc.com/v1').replace(/\/$/, '');
  const hjy_url = `${hjy_base}/chat/completions`;
  const hjy_response = await fetch(hjy_url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + process.env.LLM_API_KEY
    },
    body: JSON.stringify({
      model: process.env.LLM_MODEL || 'deepseek-ai/DeepSeek-V4-Flash',
      messages: hjy_messages,
      temperature: 0.7
    })
  });
  const hjy_data = await hjy_response.json();
  if (!hjy_response.ok) {
    throw new Error(hjy_data.error?.message || 'LLM 调用失败');
  }
  return hjy_data.choices?.[0]?.message?.content || '';
}

async function hjy_summary(hjy_req, hjy_res) {
  try {
    const hjy_movieId = Number(hjy_req.body.hjy_movieId);
    if (!hjy_movieId) {
      hjy_res.status(400).json({ code: 1, msg: '缺少 movieId', data: {} });
      return;
    }
    const hjy_movie = await hjy_movieModel.hjy_getMovieById(hjy_movieId);
    if (!hjy_movie) {
      hjy_res.status(404).json({ code: 1, msg: '电影不存在', data: {} });
      return;
    }
    const hjy_context = hjy_buildContext(hjy_movie);
    const hjy_messages = [
      { role: 'system', content: '你是豆瓣电影的影评助手，只依据提供的电影信息撰写推荐语，不要编造信息。请输出 3 句话以内的推荐语，说明这部电影讲什么、适合什么人看。' },
      { role: 'user', content: `请为下面这部电影写一段推荐语：\n${hjy_context}` }
    ];
    const hjy_result = await hjy_callLLM(hjy_messages);
    console.log('hjy_ai：推荐语生成成功', { movieId: hjy_movieId });
    hjy_res.json({ code: 0, msg: '生成推荐语成功', data: { hjy_content: hjy_result } });
  } catch (hjy_error) {
    console.error('hjy_ai：推荐语生成失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '生成推荐语失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_chat(hjy_req, hjy_res) {
  try {
    const hjy_movieId = Number(hjy_req.body.hjy_movieId);
    const hjy_question = String(hjy_req.body.hjy_question || '').trim();
    if (!hjy_movieId || !hjy_question) {
      hjy_res.status(400).json({ code: 1, msg: '缺少 movieId 或问题', data: {} });
      return;
    }
    const hjy_movie = await hjy_movieModel.hjy_getMovieById(hjy_movieId);
    if (!hjy_movie) {
      hjy_res.status(404).json({ code: 1, msg: '电影不存在', data: {} });
      return;
    }
    const hjy_context = hjy_buildContext(hjy_movie);
    const hjy_messages = [
      { role: 'system', content: `你是豆瓣电影的影评助手，只依据下面提供的电影信息回答用户问题，信息中没有的内容请回答"不清楚"，不要编造。\n电影信息：\n${hjy_context}` },
      { role: 'user', content: hjy_question }
    ];
    const hjy_result = await hjy_callLLM(hjy_messages);
    console.log('hjy_ai：问答成功', { movieId: hjy_movieId });
    hjy_res.json({ code: 0, msg: '回答成功', data: { hjy_content: hjy_result } });
  } catch (hjy_error) {
    console.error('hjy_ai：问答失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '回答失败：' + hjy_error.message, data: {} });
  }
}

module.exports = { hjy_summary, hjy_chat };
