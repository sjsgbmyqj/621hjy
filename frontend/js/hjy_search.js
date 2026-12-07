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

  hjy_renderHistory();
  hjy_load();
})();
