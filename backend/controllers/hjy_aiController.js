/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 * AI 影评助手：后端代理调用 DeepSeek，密钥不暴露前端
 */
const hjy_movieModel = require('../models/hjy_movieModel');
const hjy_categoryModel = require('../models/hjy_categoryModel');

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
  // 超时保护：避免接口长时间挂起
  const hjy_controller = new AbortController();
  const hjy_timer = setTimeout(() => hjy_controller.abort(), 30000);
  let hjy_response;
  try {
    hjy_response = await fetch(hjy_url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + process.env.LLM_API_KEY
      },
      body: JSON.stringify({
        model: process.env.LLM_MODEL || 'deepseek-ai/DeepSeek-V4-Flash',
        messages: hjy_messages,
        temperature: 0.7
      }),
      signal: hjy_controller.signal
    });
  } finally {
    clearTimeout(hjy_timer);
  }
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

/* ===== AI 智能搜索：自然语言 → 结构化筛选条件 → 参数化 SQL ===== */
const HJY_SORT_VALUES = ['rating', 'latest', 'hot'];

function hjy_parseJsonBlock(hjy_text) {
  const hjy_clean = String(hjy_text || '')
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();
  const hjy_start = hjy_clean.indexOf('{');
  const hjy_end = hjy_clean.lastIndexOf('}');
  if (hjy_start === -1 || hjy_end === -1 || hjy_end <= hjy_start) return null;
  try {
    return JSON.parse(hjy_clean.slice(hjy_start, hjy_end + 1));
  } catch (hjy_error) {
    console.error('hjy_ai：条件解析失败', hjy_error.message);
    return null;
  }
}

function hjy_clampNumber(hjy_value, hjy_min, hjy_max) {
  if (hjy_value === null || hjy_value === undefined || hjy_value === '') return null;
  const hjy_num = Number(hjy_value);
  if (!Number.isFinite(hjy_num)) return null;
  return Math.min(hjy_max, Math.max(hjy_min, hjy_num));
}

/* 白名单校验：分类只接受库中存在的 id/名称，排序只接受三种取值，数字做区间约束 */
function hjy_normalizeCondition(hjy_raw, hjy_categories) {
  const hjy_cond = {
    hjy_kw: '',
    hjy_categoryIds: [],
    hjy_categoryNames: [],
    hjy_minRating: null,
    hjy_yearFrom: null,
    hjy_yearTo: null,
    hjy_region: '',
    hjy_sort: 'rating'
  };
  if (!hjy_raw || typeof hjy_raw !== 'object') return hjy_cond;

  if (typeof hjy_raw.hjy_kw === 'string') hjy_cond.hjy_kw = hjy_raw.hjy_kw.trim().slice(0, 40);

  const hjy_idToName = new Map(hjy_categories.map((c) => [Number(c.hjy_id), c.hjy_name]));
  const hjy_nameToId = new Map(hjy_categories.map((c) => [String(c.hjy_name).trim(), Number(c.hjy_id)]));
  const hjy_pushId = (hjy_id) => {
    if (hjy_id && hjy_idToName.has(hjy_id) && !hjy_cond.hjy_categoryIds.includes(hjy_id)) {
      hjy_cond.hjy_categoryIds.push(hjy_id);
      hjy_cond.hjy_categoryNames.push(hjy_idToName.get(hjy_id));
    }
  };

  if (Array.isArray(hjy_raw.hjy_categoryIds)) hjy_raw.hjy_categoryIds.forEach((hjy_id) => hjy_pushId(Number(hjy_id)));
  if (Array.isArray(hjy_raw.hjy_categories)) hjy_raw.hjy_categories.forEach((hjy_name) => hjy_pushId(hjy_nameToId.get(String(hjy_name).trim())));

  hjy_cond.hjy_minRating = hjy_clampNumber(hjy_raw.hjy_minRating, 0, 10);
  hjy_cond.hjy_yearFrom = hjy_clampNumber(hjy_raw.hjy_yearFrom, 1900, 2100);
  hjy_cond.hjy_yearTo = hjy_clampNumber(hjy_raw.hjy_yearTo, 1900, 2100);
  if (typeof hjy_raw.hjy_region === 'string') hjy_cond.hjy_region = hjy_raw.hjy_region.trim().slice(0, 20);
  if (HJY_SORT_VALUES.includes(hjy_raw.hjy_sort)) hjy_cond.hjy_sort = hjy_raw.hjy_sort;
  return hjy_cond;
}

async function hjy_smartSearch(hjy_req, hjy_res) {
  const hjy_query = String((hjy_req.body || {}).hjy_query || '').trim();
  if (!hjy_query) {
    hjy_res.status(400).json({ code: 1, msg: '请输入你想看的电影描述', data: {} });
    return;
  }
  if (hjy_query.length > 60) {
    hjy_res.status(400).json({ code: 1, msg: '描述请控制在 60 字以内', data: {} });
    return;
  }

  try {
    const hjy_categories = await hjy_categoryModel.hjy_listCategories();
    const hjy_system = [
      '你是豆瓣电影的搜索意图解析器。把用户的一句话需求解析成 JSON 筛选条件。',
      '只输出 JSON 对象本身，不要解释，不要 markdown 代码块。',
      '可用分类（名称=ID）：' + hjy_categories.map((c) => `${c.hjy_name}=${c.hjy_id}`).join('、'),
      'JSON 字段：{"hjy_kw":"标题/导演/演员关键词，没有就空字符串","hjy_categoryIds":[分类ID数组],"hjy_minRating":最低评分或null,"hjy_yearFrom":起始年份或null,"hjy_yearTo":结束年份或null,"hjy_region":"地区如 中国大陆/美国/日本，没有就空字符串","hjy_sort":"rating|latest|hot"}',
      '规则：只填用户明确提到的条件；"国产"=地区中国大陆；"高分"=hjy_minRating 8；"最新/刚上映"=hjy_sort latest；无法确定时给默认值（空字符串/空数组/null/rating）。'
    ].join('\n');

    const hjy_messages = [
      { role: 'system', content: hjy_system },
      { role: 'user', content: hjy_query }
    ];
    let hjy_text = '';
    try {
      hjy_text = await hjy_callLLM(hjy_messages);
    } catch (hjy_firstError) {
      // 模型偶发失败时重试一次，降低演示时降级概率
      console.error('hjy_ai：意图解析首次失败，重试一次', hjy_firstError.message);
      hjy_text = await hjy_callLLM(hjy_messages);
    }
    const hjy_condition = hjy_normalizeCondition(hjy_parseJsonBlock(hjy_text), hjy_categories);
    const hjy_result = await hjy_movieModel.hjy_smartSearch(hjy_condition);
    console.log('hjy_ai：智能搜索成功', { hjy_query, hjy_total: hjy_result.hjy_total });
    hjy_res.json({
      code: 0,
      msg: '解析成功',
      data: {
        hjy_query,
        hjy_condition,
        hjy_total: hjy_result.hjy_total,
        hjy_list: hjy_result.hjy_list,
        hjy_fallback: false
      }
    });
  } catch (hjy_error) {
    // 降级：大模型不可用时退回普通关键词搜索，保证功能可用
    console.error('hjy_ai：智能搜索降级为关键词搜索', hjy_error.message);
    try {
      const hjy_fallback = await hjy_movieModel.hjy_listMovies({ hjy_kw: hjy_query, hjy_size: 12 });
      hjy_res.json({
        code: 0,
        msg: 'AI 暂不可用，已按关键词搜索',
        data: {
          hjy_query,
          hjy_condition: { hjy_kw: hjy_query, hjy_categoryNames: [], hjy_minRating: null, hjy_yearFrom: null, hjy_yearTo: null, hjy_region: '', hjy_sort: 'rating' },
          hjy_total: hjy_fallback.hjy_total,
          hjy_list: hjy_fallback.hjy_list,
          hjy_fallback: true
        }
      });
    } catch (hjy_fallbackError) {
      hjy_res.status(500).json({ code: 1, msg: '智能搜索失败：' + hjy_fallbackError.message, data: {} });
    }
  }
}

module.exports = { hjy_summary, hjy_chat, hjy_smartSearch };
