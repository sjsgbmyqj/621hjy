/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
(function () {
  const hjy = window.hjy;
  let hjy_categoryId = 0;
  let hjy_sort = 'rating';
  let hjy_page = 1;
  const hjy_size = 10;

  async function hjy_loadCategories() {
    const hjy_res = await hjy.request('/api/category/list');
    if (hjy_res.code !== 0) return;
    const hjy_tabs = document.getElementById('hjy_category_tabs');
    (hjy_res.data || []).forEach((c) => {
      const hjy_btn = document.createElement('button');
      hjy_btn.className = 'hjy_tab';
      hjy_btn.setAttribute('data-hjy-cat', c.hjy_id);
      hjy_btn.textContent = c.hjy_name;
      hjy_btn.addEventListener('click', () => hjy_selectCategory(c.hjy_id));
      hjy_tabs.appendChild(hjy_btn);
    });
  }

  function hjy_selectCategory(id) {
    hjy_categoryId = id;
    hjy_page = 1;
    document.querySelectorAll('#hjy_category_tabs .hjy_tab').forEach((b) => {
      b.classList.toggle('hjy_active', Number(b.getAttribute('data-hjy-cat')) === id);
    });
    hjy_loadMovies();
  }

  function hjy_selectSort(sort) {
    hjy_sort = sort;
    hjy_page = 1;
    document.querySelectorAll('#hjy_sort_tabs .hjy_tab').forEach((b) => {
      b.classList.toggle('hjy_active', b.getAttribute('data-hjy-sort') === sort);
    });
    hjy_loadMovies();
  }

  async function hjy_loadMovies() {
    let hjy_url = '/api/movie/list?page=' + hjy_page + '&size=' + hjy_size + '&sort=' + hjy_sort;
    if (hjy_categoryId) hjy_url += '&categoryId=' + hjy_categoryId;
    const hjy_res = await hjy.request(hjy_url);
    if (hjy_res.code !== 0) return;
    const hjy_data = hjy_res.data;
    const hjy_grid = document.getElementById('hjy_movie_grid');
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
        hjy_loadMovies();
      });
    });
  }

  document.querySelectorAll('#hjy_sort_tabs .hjy_tab').forEach((b) => {
    b.addEventListener('click', () => hjy_selectSort(b.getAttribute('data-hjy-sort')));
  });
  document.querySelector('[data-hjy-cat="0"]').addEventListener('click', () => hjy_selectCategory(0));

  hjy_loadCategories();
  hjy_loadMovies();
})();
