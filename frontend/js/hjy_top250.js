/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
(function () {
  const hjy = window.hjy;

  async function hjy_load() {
    const hjy_res = await hjy.request('/api/movie/top250');
    if (hjy_res.code !== 0) return;
    const hjy_list = hjy_res.data || [];
    document.getElementById('hjy_rank_list').innerHTML = hjy_list.map((m, i) =>
      '<a class="hjy_rank_item" href="detail.html?id=' + m.hjy_id + '">' +
      '<span class="hjy_rank_no">' + (i + 1) + '</span>' +
      '<img class="hjy_rank_poster" src="' + (m.hjy_cover_image || 'images/hjy_poster_1.svg') + '" alt="' + hjy.esc(m.hjy_title) + '">' +
      '<div class="hjy_rank_info"><h3>' + hjy.esc(m.hjy_title) + '</h3>' +
      '<p>' + hjy.esc(m.hjy_director || '') + ' · ' + hjy.esc(m.hjy_region || '') + ' · ' +
      hjy.esc((m.hjy_release_date || '').slice(0, 10)) + '</p></div>' +
      '<div style="text-align:right;">' + hjy.stars(m.hjy_rating) +
      '<div class="hjy_rating_num">' + Number(m.hjy_rating).toFixed(1) + '</div></div></a>'
    ).join('') || '<div class="hjy_empty_tip">暂无数据</div>';
  }

  hjy_load();
})();
