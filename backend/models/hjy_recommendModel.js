/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 * 混合推荐：内容召回（同分类 0.6）+ 协同召回（相似用户 0.4）+ 冷启动热门兜底
 */
const { hjy_query } = require('../config/hjy_db');

function hjy_inPlaceholders(hjy_arr) {
  return hjy_arr.map(() => '?').join(', ');
}

async function hjy_getUserBehaviors(hjy_userId) {
  return hjy_query(
    'SELECT hjy_movie_id, hjy_action_type FROM hjy_behavior WHERE hjy_user_id = ?',
    [hjy_userId]
  );
}

async function hjy_recommend(hjy_userId, hjy_size = 10) {
  const hjy_behaviors = await hjy_getUserBehaviors(hjy_userId);
  const hjy_seenIds = hjy_behaviors.map((b) => b.hjy_movie_id);

  // 冷启动兜底：无行为数据返回热门
  if (hjy_behaviors.length === 0) {
    return hjy_query(
      `SELECT m.*, c.hjy_name AS hjy_category_name FROM hjy_movie m
       LEFT JOIN hjy_category c ON m.hjy_category_id = c.hjy_id
       ORDER BY m.hjy_rating DESC, m.hjy_rating_count DESC LIMIT ?`,
      [hjy_size]
    );
  }

  const hjy_prefer = hjy_behaviors.filter((b) => b.hjy_action_type !== 'want');
  const hjy_preferIds = hjy_prefer.map((b) => b.hjy_movie_id);

  // 内容召回：感兴趣电影的分类
  let hjy_categoryIds = [];
  if (hjy_preferIds.length) {
    const hjy_cats = await hjy_query(
      `SELECT DISTINCT hjy_category_id FROM hjy_movie WHERE hjy_id IN (${hjy_inPlaceholders(hjy_preferIds)})`,
      hjy_preferIds
    );
    hjy_categoryIds = hjy_cats.map((r) => r.hjy_category_id);
  }

  // 协同召回：构建用户-电影集合，计算 Jaccard 相似度取 Top5
  const hjy_allBehaviors = await hjy_query(
    'SELECT hjy_user_id, hjy_movie_id FROM hjy_behavior'
  );
  const hjy_userMap = {};
  for (const b of hjy_allBehaviors) {
    if (!hjy_userMap[b.hjy_user_id]) hjy_userMap[b.hjy_user_id] = new Set();
    hjy_userMap[b.hjy_user_id].add(b.hjy_movie_id);
  }
  const hjy_me = hjy_userMap[hjy_userId] || new Set();
  const hjy_sim = [];
  for (const uid of Object.keys(hjy_userMap)) {
    if (Number(uid) === Number(hjy_userId)) continue;
    const other = hjy_userMap[uid];
    let hjy_inter = 0;
    for (const mid of hjy_me) if (other.has(mid)) hjy_inter += 1;
    const hjy_union = new Set([...hjy_me, ...other]).size;
    const hjy_jaccard = hjy_union ? hjy_inter / hjy_union : 0;
    if (hjy_jaccard > 0) hjy_sim.push({ uid: Number(uid), jaccard: hjy_jaccard, other });
  }
  hjy_sim.sort((a, b) => b.jaccard - a.jaccard);
  const hjy_topSim = hjy_sim.slice(0, 5);
  const hjy_collabIds = new Set();
  for (const s of hjy_topSim) {
    for (const mid of s.other) {
      if (!hjy_me.has(mid)) hjy_collabIds.add(mid);
    }
  }

  // 加权打分
  const hjy_scoreMap = new Map();
  const hjy_addScore = (id, weight) => {
    hjy_scoreMap.set(id, (hjy_scoreMap.get(id) || 0) + weight);
  };
  if (hjy_categoryIds.length) {
    const hjy_contentRows = await hjy_query(
      `SELECT hjy_id FROM hjy_movie WHERE hjy_category_id IN (${hjy_inPlaceholders(hjy_categoryIds)})`,
      hjy_categoryIds
    );
    for (const r of hjy_contentRows) {
      if (!hjy_seenIds.includes(r.hjy_id)) hjy_addScore(r.hjy_id, 0.6);
    }
  }
  for (const mid of hjy_collabIds) hjy_addScore(mid, 0.4);

  const hjy_ranked = [...hjy_scoreMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, hjy_size)
    .map((e) => e[0]);

  if (hjy_ranked.length === 0) {
    return hjy_query(
      `SELECT m.*, c.hjy_name AS hjy_category_name FROM hjy_movie m
       LEFT JOIN hjy_category c ON m.hjy_category_id = c.hjy_id
       ORDER BY m.hjy_rating DESC LIMIT ?`,
      [hjy_size]
    );
  }

  const hjy_rows = await hjy_query(
    `SELECT m.*, c.hjy_name AS hjy_category_name FROM hjy_movie m
     LEFT JOIN hjy_category c ON m.hjy_category_id = c.hjy_id
     WHERE m.hjy_id IN (${hjy_inPlaceholders(hjy_ranked)})`,
    hjy_ranked
  );
  const hjy_orderMap = {};
  hjy_ranked.forEach((id, i) => { hjy_orderMap[id] = i; });
  hjy_rows.sort((a, b) => hjy_orderMap[a.hjy_id] - hjy_orderMap[b.hjy_id]);
  return hjy_rows;
}

module.exports = { hjy_recommend, hjy_getUserBehaviors };
