/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
(function () {
  const hjy = window.hjy;
  const hjy_params = new URLSearchParams(location.search);
  const hjy_kw = hjy_params.get('kw') || '';
  const hjy_size = 10;
  let hjy_page = 1;
  const HJY_HISTORY_KEY = 'hjy_search_history';

  if (hjy_kw) {
    const hjy_input = document.getElementById('hjy_nav_kw');
    if (hjy_input) hjy_input.value = hjy_kw;
    hjy_saveHistory(hjy_kw);
  }

  function hjy_saveHistory(kw) {
    const hjy_list = hjy_getHistory();
    const hjy_next = [kw].concat(hjy_list.filter((x) => x !== kw)).slice(0, 8);
    localStorage.setItem(HJY_HISTORY_KEY, JSON.stringify(hjy_next));
  }
  function hjy_getHistory() {
    try { return JSON.parse(localStorage.getItem(HJY_HISTORY_KEY) || '[]'); } catch (e) { return []; }
  }
  function hjy_renderHistory() {
    const hjy_list = hjy_getHistory();
    const hjy_box = document.getElementById('hjy_history');
    hjy_box.innerHTML = hjy_list.map((k) =>
      '<a class="hjy_tab" href="search.html?kw=' + encodeURIComponent(k) + '" style="font-size:13px;padding:4px 12px;">' + hjy.esc(k) + '</a>'
    ).join('');
  }

  async function hjy_load() {
    if (!hjy_kw) {
      document.getElementById('hjy_empty').style.display = 'block';
      document.getElementById('hjy_empty').textContent = '请输入搜索关键词';
      return;
    }
    const hjy_res = await hjy.request('/api/movie/search?kw=' + encodeURIComponent(hjy_kw) + '&page=' + hjy_page + '&size=' + hjy_size);
    if (hjy_res.code !== 0) return;
    const hjy_data = hjy_res.data;
    const hjy_grid = document.getElementById('hjy_result_grid');
    const hjy_empty = document.getElementById('hjy_empty');
    hjy_grid.innerHTML = (hjy_data.hjy_list || []).map(hjy.movieCard).join('');
    hjy_empty.style.display = hjy_data.hjy_list.length ? 'none' : 'block';
    hjy_renderPagination(hjy_data.hjy_total);
  }

  function hjy_renderPagination(total) {
    const hjy_box = document.getElementById('hjy_pagination');
    const hjy_pages = Math.max(1, Math.ceil(total / hjy_size));
    let hjy_html = '';
    for (let i = 1; i <= hjy_pages; i++) {
      hjy_html += '<button class="hjy_page_btn' + (i === hjy_page ? ' hjy_active' : '') + '" data-hjy-page="' + i + '">' + i + '</button>';
    }
    hjy_box.innerHTML = hjy_html;
    hjy_box.querySelectorAll('.hjy_page_btn').forEach((b) => {
      b.addEventListener('click', () => {
        hjy_page = Number(b.getAttribute('data-hjy-page'));
        hjy_load();
      });
    });
  }

  /* ===== AI 智能搜索 ===== */
  const hjy_aiForm = document.getElementById('hjy_ai_form');
  const hjy_aiInput = document.getElementById('hjy_ai_query');
  const hjy_aiTags = document.getElementById('hjy_ai_tags');
  const hjy_aiResult = document.getElementById('hjy_ai_result');
  const hjy_aiEmpty = document.getElementById('hjy_ai_empty');
  const hjy_aiSubmit = document.getElementById('hjy_ai_submit');
  const HJY_SORT_TEXT = { rating: '按评分排序', latest: '按上映时间排序', hot: '按热度排序' };

  function hjy_tag(text, extra) {
    return '<span class="hjy_ai_tag' + (extra ? ' ' + extra : '') + '">' + hjy.esc(text) + '</span>';
  }

  function hjy_renderAiTags(hjy_cond, hjy_total, hjy_fallback) {
    const hjy_tags = [];
    if (hjy_cond.hjy_kw) hjy_tags.push(hjy_tag('关键词：' + hjy_cond.hjy_kw));
    (hjy_cond.hjy_categoryNames || []).forEach((hjy_name) => hjy_tags.push(hjy_tag('类型：' + hjy_name)));
    if (hjy_cond.hjy_minRating !== null && hjy_cond.hjy_minRating !== undefined) hjy_tags.push(hjy_tag('评分 ≥ ' + hjy_cond.hjy_minRating));
    if (hjy_cond.hjy_yearFrom) hjy_tags.push(hjy_tag(hjy_cond.hjy_yearFrom + ' 年之后'));
    if (hjy_cond.hjy_yearTo) hjy_tags.push(hjy_tag(hjy_cond.hjy_yearTo + ' 年之前'));
    if (hjy_cond.hjy_region) hjy_tags.push(hjy_tag('地区：' + hjy_cond.hjy_region));
    if (HJY_SORT_TEXT[hjy_cond.hjy_sort]) hjy_tags.push(hjy_tag(HJY_SORT_TEXT[hjy_cond.hjy_sort]));
    hjy_tags.push(hjy_tag('命中 ' + hjy_total + ' 部', 'hjy_ai_tag_count'));
    if (hjy_fallback) hjy_tags.push(hjy_tag('AI 暂不可用，已按关键词搜索', 'hjy_ai_tag_warn'));
    hjy_aiTags.innerHTML = hjy_tags.length ? hjy_tags.join('') : '';
  }

  hjy_aiForm.addEventListener('submit', async (hjy_event) => {
    hjy_event.preventDefault();
    const hjy_query = hjy_aiInput.value.trim();
    if (!hjy_query) { hjy.toast('请先描述你想看的电影'); return; }
    hjy_aiSubmit.disabled = true;
    hjy_aiSubmit.textContent = 'AI 解析中…';
    hjy_aiTags.innerHTML = hjy_tag('正在理解你的需求…', 'hjy_ai_tag_loading');
    hjy_aiResult.innerHTML = '';
    hjy_aiEmpty.style.display = 'none';
    try {
      const hjy_res = await hjy.request('/api/ai/search', {
        method: 'POST',
        body: JSON.stringify({ hjy_query })
      });
      if (hjy_res.code !== 0) {
        hjy_aiTags.innerHTML = '';
        hjy.toast(hjy_res.msg);
        return;
      }
      const hjy_data = hjy_res.data || {};
      const hjy_list = hjy_data.hjy_list || [];
      hjy_renderAiTags(hjy_data.hjy_condition || {}, hjy_data.hjy_total || 0, hjy_data.hjy_fallback);
      hjy_aiResult.innerHTML = hjy_list.map(hjy.movieCard).join('');
      hjy_aiEmpty.style.display = hjy_list.length ? 'none' : 'block';
      console.log('hjy_search：AI 智能搜索完成', hjy_data.hjy_condition);
    } catch (hjy_error) {
      hjy_aiTags.innerHTML = '';
      hjy.toast('智能搜索请求失败');
      console.error('hjy_search：智能搜索异常', hjy_error);
    } finally {
      hjy_aiSubmit.disabled = false;
      hjy_aiSubmit.textContent = 'AI 帮我找';
    }
  });

  hjy_renderHistory();
  hjy_load();
})();
