/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
(function () {
  const hjy = window.hjy;
  const hjy_size = 8;
  const hjy_state = {
    movie: { page: 1, kw: '' },
    category: { page: 1, kw: '' },
    user: { page: 1, kw: '' },
    comment: { page: 1, kw: '' }
  };
  let hjy_categories = [];
let hjy_movies = [];
let hjy_users = [];
const hjy_userCache = new Map();
const hjy_commentCache = new Map();

  if (!hjy.getToken()) { location.href = 'login.html'; return; }

  /* ===== 菜单切换 ===== */
  document.querySelectorAll('.hjy_admin_menu button').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.hjy_admin_menu button').forEach((x) => x.classList.toggle('hjy_active', x === b));
      document.querySelectorAll('.hjy_admin_section').forEach((s) => {
        s.classList.toggle('hjy_active', s.id === 'hjy_section_' + b.getAttribute('data-hjy-section'));
      });
      if (b.getAttribute('data-hjy-section') === 'dashboard') hjy_loadDashboard();
    });
  });

  function hjy_openModal(title, formHtml) {
    document.getElementById('hjy_modal_title').textContent = title;
    // 用新表单元素替换旧元素，避免多次打开弹窗后 submit 监听器累加导致重复提交
    const hjy_oldForm = document.getElementById('hjy_modal_form');
    const hjy_newForm = hjy_oldForm.cloneNode(false);
    hjy_newForm.innerHTML = formHtml;
    hjy_oldForm.replaceWith(hjy_newForm);
    const hjy_modal = document.getElementById('hjy_modal');
    hjy_modal.style.display = 'flex';
    hjy_modal.onclick = (e) => { if (e.target === hjy_modal) hjy_closeModal(); };
  }
  function hjy_closeModal() {
    document.getElementById('hjy_modal').style.display = 'none';
  }

  function hjy_renderPagination(boxId, total, cb) {
    const hjy_box = document.getElementById(boxId);
    const hjy_pages = Math.max(1, Math.ceil(total / hjy_size));
    let hjy_html = '';
    for (let i = 1; i <= hjy_pages; i++) {
      hjy_html += '<button class="hjy_page_btn" data-hjy-page="' + i + '">' + i + '</button>';
    }
    hjy_box.innerHTML = hjy_html;
    hjy_box.querySelectorAll('.hjy_page_btn').forEach((b) => {
      b.addEventListener('click', () => { cb(Number(b.getAttribute('data-hjy-page'))); });
    });
  }

  /* ===== 仪表盘 ===== */
  async function hjy_loadDashboard() {
    const hjy_res = await hjy.request('/api/admin/stat/overview');
    if (hjy_res.code !== 0) return;
    const hjy_d = hjy_res.data;
    const hjy_total = hjy_d.hjy_total;
    document.getElementById('hjy_stat_cards').innerHTML =
      '<div class="hjy_stat_card"><b>' + hjy_total.movie + '</b><span>电影总数</span></div>' +
      '<div class="hjy_stat_card"><b>' + hjy_total.category + '</b><span>分类总数</span></div>' +
      '<div class="hjy_stat_card"><b>' + hjy_total.user + '</b><span>注册用户</span></div>' +
      '<div class="hjy_stat_card"><b>' + hjy_total.comment + '</b><span>短评总数</span></div>';

    const hjy_chartCategory = echarts.init(document.getElementById('hjy_chart_category'));
    hjy_chartCategory.setOption({
      title: { text: '各分类电影数量', left: 'center', textStyle: { fontSize: 14 } },
      tooltip: {},
      xAxis: { type: 'category', data: hjy_d.hjy_categoryDist.map((x) => x.name), axisLabel: { rotate: 30 } },
      yAxis: { type: 'value', minInterval: 1 },
      series: [{ type: 'bar', data: hjy_d.hjy_categoryDist.map((x) => x.value), itemStyle: { color: '#00a94f' }, barMaxWidth: 26 }],
      grid: { left: 40, right: 20, bottom: 60, top: 40 }
    });

    const hjy_chartWeek = echarts.init(document.getElementById('hjy_chart_week'));
    hjy_chartWeek.setOption({
      title: { text: '近 7 天新增电影', left: 'center', textStyle: { fontSize: 14 } },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: hjy_d.hjy_weekNew.map((x) => x.date) },
      yAxis: { type: 'value', minInterval: 1, max: (v) => Math.max(5, v.max) },
      series: [{
        type: 'line',
        data: hjy_d.hjy_weekNew.map((x) => x.value),
        smooth: true,
        symbolSize: 7,
        label: { show: true, position: 'top', fontSize: 11, color: '#666' },
        itemStyle: { color: '#00a94f' },
        areaStyle: { opacity: 0.15 }
      }],
      grid: { left: 40, right: 20, bottom: 30, top: 40 }
    });
  }

  /* ===== 电影管理 ===== */
  async function hjy_loadMovies(page) {
    if (page) hjy_state.movie.page = page;
    const hjy_s = hjy_state.movie;
    const hjy_url = '/api/admin/movie?page=' + hjy_s.page + '&size=' + hjy_size + (hjy_s.kw ? '&kw=' + encodeURIComponent(hjy_s.kw) : '');
    const hjy_res = await hjy.request(hjy_url);
    if (hjy_res.code !== 0) return;
    const hjy_d = hjy_res.data;
    document.getElementById('hjy_movie_table').innerHTML =
      '<table class="hjy_table"><thead><tr><th>ID</th><th>标题</th><th>分类</th><th>评分</th><th>上映</th><th>操作</th></tr></thead><tbody>' +
      hjy_d.list.map((m) =>
        '<tr><td>' + m.hjy_id + '</td><td>' + hjy.esc(m.hjy_title) + '</td><td>' + hjy.esc(m.hjy_category_name || '') + '</td>' +
        '<td>' + Number(m.hjy_rating).toFixed(1) + '</td><td>' + hjy.esc((m.hjy_release_date || '').slice(0, 10)) + '</td>' +
        '<td><button class="hjy_btn hjy_btn_sm hjy_btn_ghost" data-hjy-edit="' + m.hjy_id + '">编辑</button> ' +
        '<button class="hjy_btn hjy_btn_sm hjy_btn_danger" data-hjy-del="' + m.hjy_id + '">删除</button></td></tr>'
      ).join('') + '</tbody></table>';
    hjy_renderPagination('hjy_movie_pagination', hjy_d.total, hjy_loadMovies);
    document.querySelectorAll('[data-hjy-edit]').forEach((b) => b.addEventListener('click', () => hjy_openMovieForm(Number(b.getAttribute('data-hjy-edit')))));
    document.querySelectorAll('[data-hjy-del]').forEach((b) => b.addEventListener('click', () => hjy_deleteMovie(Number(b.getAttribute('data-hjy-del')))));
  }

  async function hjy_openMovieForm(id) {
    await hjy_ensureCategories();
    let m = { hjy_category_id: hjy_categories[0] ? hjy_categories[0].hjy_id : '' };
    if (id) {
      const hjy_res = await hjy.request('/api/movie/detail?id=' + id);
      if (hjy_res.code === 0) m = hjy_res.data;
    }
    const hjy_catOptions = hjy_categories.map((c) =>
      '<option value="' + c.hjy_id + '"' + (Number(c.hjy_id) === Number(m.hjy_category_id) ? ' selected' : '') + '>' + hjy.esc(c.hjy_name) + '</option>'
    ).join('');
    hjy_openModal(id ? '编辑电影' : '新增电影',
      '<div class="hjy_field"><label>标题 *</label><input class="hjy_input" id="hjy_f_title" value="' + hjy.esc(m.hjy_title || '') + '"></div>' +
      '<div class="hjy_field"><label>原名</label><input class="hjy_input" id="hjy_f_original" value="' + hjy.esc(m.hjy_original_title || '') + '"></div>' +
      '<div class="hjy_field"><label>分类 *</label><select class="hjy_input" id="hjy_f_category">' + hjy_catOptions + '</select></div>' +
      '<div class="hjy_field"><label>导演</label><input class="hjy_input" id="hjy_f_director" value="' + hjy.esc(m.hjy_director || '') + '"></div>' +
      '<div class="hjy_field"><label>主演（逗号分隔）</label><input class="hjy_input" id="hjy_f_actors" value="' + hjy.esc(m.hjy_actors || '') + '"></div>' +
      '<div class="hjy_field"><label>地区</label><input class="hjy_input" id="hjy_f_region" value="' + hjy.esc(m.hjy_region || '') + '"></div>' +
      '<div class="hjy_field"><label>上映日期</label><input class="hjy_input" type="date" id="hjy_f_date" value="' + hjy.esc((m.hjy_release_date || '').slice(0, 10)) + '"></div>' +
      '<div class="hjy_field"><label>评分</label><input class="hjy_input" type="number" step="0.1" id="hjy_f_rating" value="' + (m.hjy_rating || 0) + '"></div>' +
      '<div class="hjy_field"><label>简介</label><textarea class="hjy_input" id="hjy_f_desc" rows="3">' + hjy.esc(m.hjy_description || '') + '</textarea></div>' +
      '<button class="hjy_btn" type="submit">保存</button>'
    );
    document.getElementById('hjy_modal_form').addEventListener('submit', (e) => {
      e.preventDefault();
      hjy_saveMovie(id);
    });
  }

  async function hjy_saveMovie(id) {
    const hjy_body = {
      hjy_title: document.getElementById('hjy_f_title').value.trim(),
      hjy_original_title: document.getElementById('hjy_f_original').value.trim(),
      hjy_category_id: Number(document.getElementById('hjy_f_category').value),
      hjy_director: document.getElementById('hjy_f_director').value.trim(),
      hjy_actors: document.getElementById('hjy_f_actors').value.trim(),
      hjy_region: document.getElementById('hjy_f_region').value.trim(),
      hjy_release_date: document.getElementById('hjy_f_date').value,
      hjy_rating: Number(document.getElementById('hjy_f_rating').value) || 0,
      hjy_description: document.getElementById('hjy_f_desc').value.trim(),
      hjy_cover_image: 'images/hjy_poster_' + ((id ? id : 1) % 8 + 1) + '.svg'
    };
    if (!hjy_body.hjy_title || !hjy_body.hjy_category_id) { hjy.toast('标题与分类必填'); return; }
    const hjy_url = id ? '/api/admin/movie/' + id : '/api/admin/movie';
    const hjy_method = id ? 'PUT' : 'POST';
    const hjy_res = await hjy.request(hjy_url, { method: hjy_method, body: JSON.stringify(hjy_body) });
    hjy.toast(hjy_res.msg);
    if (hjy_res.code === 0) { hjy_movies = []; hjy_closeModal(); hjy_loadMovies(); }
  }

  async function hjy_deleteMovie(id) {
    if (!confirm('确认删除该电影？相关评论与行为也将删除。')) return;
    const hjy_res = await hjy.request('/api/admin/movie/' + id, { method: 'DELETE' });
    hjy.toast(hjy_res.msg);
    if (hjy_res.code === 0) { hjy_movies = []; hjy_loadMovies(); }
  }

  /* ===== 分类管理 ===== */
  async function hjy_loadCategories(page) {
    if (page) hjy_state.category.page = page;
    const hjy_s = hjy_state.category;
    const hjy_url = '/api/admin/category?page=' + hjy_s.page + '&size=' + hjy_size + (hjy_s.kw ? '&kw=' + encodeURIComponent(hjy_s.kw) : '');
    const hjy_res = await hjy.request(hjy_url);
    if (hjy_res.code !== 0) return;
    const hjy_d = hjy_res.data;
    document.getElementById('hjy_category_table').innerHTML =
      '<table class="hjy_table"><thead><tr><th>ID</th><th>分类名</th><th>操作</th></tr></thead><tbody>' +
      hjy_d.list.map((c) =>
        '<tr><td>' + c.hjy_id + '</td><td>' + hjy.esc(c.hjy_name) + '</td>' +
        '<td><button class="hjy_btn hjy_btn_sm hjy_btn_ghost" data-hjy-cedit="' + c.hjy_id + '" data-hjy-cname="' + hjy.esc(c.hjy_name) + '">编辑</button> ' +
        '<button class="hjy_btn hjy_btn_sm hjy_btn_danger" data-hjy-cdel="' + c.hjy_id + '">删除</button></td></tr>'
      ).join('') + '</tbody></table>';
    hjy_renderPagination('hjy_category_pagination', hjy_d.total, hjy_loadCategories);
    document.querySelectorAll('[data-hjy-cedit]').forEach((b) => b.addEventListener('click', () => hjy_openCategoryForm(Number(b.getAttribute('data-hjy-cedit')), b.getAttribute('data-hjy-cname'))));
    document.querySelectorAll('[data-hjy-cdel]').forEach((b) => b.addEventListener('click', () => hjy_deleteCategory(Number(b.getAttribute('data-hjy-cdel')))));
  }

  function hjy_openCategoryForm(id, name) {
    hjy_openModal(id ? '编辑分类' : '新增分类',
      '<div class="hjy_field"><label>分类名 *</label><input class="hjy_input" id="hjy_f_cname" value="' + hjy.esc(name || '') + '"></div>' +
      '<button class="hjy_btn" type="submit">保存</button>');
    document.getElementById('hjy_modal_form').addEventListener('submit', (e) => {
      e.preventDefault();
      hjy_saveCategory(id);
    });
  }

  async function hjy_saveCategory(id) {
    const hjy_name = document.getElementById('hjy_f_cname').value.trim();
    if (!hjy_name) { hjy.toast('分类名不能为空'); return; }
    const hjy_url = id ? '/api/admin/category/' + id : '/api/admin/category';
    const hjy_method = id ? 'PUT' : 'POST';
    const hjy_res = await hjy.request(hjy_url, { method: hjy_method, body: JSON.stringify({ hjy_name }) });
    hjy.toast(hjy_res.msg);
    if (hjy_res.code === 0) { hjy_closeModal(); hjy_loadCategories(); hjy_ensureCategories(); }
  }

  async function hjy_deleteCategory(id) {
    if (!confirm('确认删除该分类？')) return;
    const hjy_res = await hjy.request('/api/admin/category/' + id, { method: 'DELETE' });
    hjy.toast(hjy_res.msg);
    if (hjy_res.code === 0) hjy_loadCategories();
  }

  /* ===== 用户管理 ===== */
  async function hjy_loadUsers(page) {
    if (page) hjy_state.user.page = page;
    const hjy_s = hjy_state.user;
    const hjy_url = '/api/admin/user?page=' + hjy_s.page + '&size=' + hjy_size + (hjy_s.kw ? '&kw=' + encodeURIComponent(hjy_s.kw) : '');
    const hjy_res = await hjy.request(hjy_url);
    if (hjy_res.code !== 0) return;
    const hjy_d = hjy_res.data;
    document.getElementById('hjy_user_table').innerHTML =
      '<table class="hjy_table"><thead><tr><th>ID</th><th>用户名</th><th>邮箱</th><th>注册时间</th><th>操作</th></tr></thead><tbody>' +
      hjy_d.list.map((u) => {
      hjy_userCache.set(Number(u.hjy_id), u);
      return '<tr><td>' + u.hjy_id + '</td><td>' + hjy.esc(u.hjy_username) + '</td><td>' + hjy.esc(u.hjy_email || '') + '</td>' +
        '<td>' + hjy.esc((u.hjy_created_at || '').slice(0, 10)) + '</td>' +
        '<td><button class="hjy_btn hjy_btn_sm hjy_btn_ghost" data-hjy-uedit="' + u.hjy_id + '">编辑</button> ' +
        '<button class="hjy_btn hjy_btn_sm hjy_btn_danger" data-hjy-udel="' + u.hjy_id + '">删除</button></td></tr>';
    }).join('') + '</tbody></table>';
    hjy_renderPagination('hjy_user_pagination', hjy_d.total, hjy_loadUsers);
    document.querySelectorAll('[data-hjy-uedit]').forEach((b) => b.addEventListener('click', () => hjy_openUserForm(Number(b.getAttribute('data-hjy-uedit')))));
    document.querySelectorAll('[data-hjy-udel]').forEach((b) => b.addEventListener('click', () => hjy_deleteUser(Number(b.getAttribute('data-hjy-udel')))));
  }

  function hjy_openUserForm(id) {
    const u = id ? (hjy_userCache.get(id) || {}) : {};
    hjy_openModal(id ? '编辑用户' : '新增用户',
      '<div class="hjy_field"><label>用户名 *（3-20 位字母/数字/下划线）</label><input class="hjy_input" id="hjy_f_uname" value="' + hjy.esc(u.hjy_username || '') + '"></div>' +
      '<div class="hjy_field"><label>邮箱</label><input class="hjy_input" id="hjy_f_uemail" value="' + hjy.esc(u.hjy_email || '') + '"></div>' +
      (id
        ? '<div class="hjy_field"><label>密码</label><input class="hjy_input" value="********" disabled></div>'
        : '<div class="hjy_field"><label>初始密码 *（至少 6 位）</label><input class="hjy_input" type="password" id="hjy_f_upassword" autocomplete="new-password"></div>') +
      '<button class="hjy_btn" type="submit">保存</button>'
    );
    document.getElementById('hjy_modal_form').addEventListener('submit', (e) => {
      e.preventDefault();
      hjy_saveUser(id);
    });
  }

  async function hjy_saveUser(id) {
    const hjy_username = document.getElementById('hjy_f_uname').value.trim();
    const hjy_email = document.getElementById('hjy_f_uemail').value.trim();
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(hjy_username)) { hjy.toast('用户名须为 3-20 位字母/数字/下划线'); return; }
    if (hjy_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(hjy_email)) { hjy.toast('邮箱格式不正确'); return; }
    const hjy_body = { hjy_username, hjy_email };
    if (!id) {
      const hjy_password = document.getElementById('hjy_f_upassword').value;
      if (hjy_password.length < 6) { hjy.toast('密码长度至少 6 位'); return; }
      hjy_body.hjy_password = hjy_password;
    }
    const hjy_res = await hjy.request(id ? '/api/admin/user/' + id : '/api/admin/user', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(hjy_body)
    });
    hjy.toast(hjy_res.msg);
    if (hjy_res.code === 0) { hjy_users = []; hjy_closeModal(); hjy_loadUsers(); }
  }

  async function hjy_deleteUser(id) {
    if (!confirm('确认删除该用户？其评论与行为也将删除。')) return;
    const hjy_res = await hjy.request('/api/admin/user/' + id, { method: 'DELETE' });
    hjy.toast(hjy_res.msg);
    if (hjy_res.code === 0) { hjy_users = []; hjy_loadUsers(); }
  }

  /* ===== 评论管理 ===== */
  async function hjy_loadComments(page) {
    if (page) hjy_state.comment.page = page;
    const hjy_s = hjy_state.comment;
    const hjy_url = '/api/admin/comment?page=' + hjy_s.page + '&size=' + hjy_size + (hjy_s.kw ? '&kw=' + encodeURIComponent(hjy_s.kw) : '');
    const hjy_res = await hjy.request(hjy_url);
    if (hjy_res.code !== 0) return;
    const hjy_d = hjy_res.data;
    document.getElementById('hjy_comment_table').innerHTML =
      '<table class="hjy_table"><thead><tr><th>ID</th><th>电影</th><th>用户</th><th>内容</th><th>操作</th></tr></thead><tbody>' +
      hjy_d.list.map((c) => {
      hjy_commentCache.set(Number(c.hjy_id), c);
      return '<tr><td>' + c.hjy_id + '</td><td>' + hjy.esc(c.hjy_title || '') + '</td><td>' + hjy.esc(c.hjy_username || '') + '</td>' +
        '<td>' + hjy.esc(c.hjy_content || '') + '</td>' +
        '<td><button class="hjy_btn hjy_btn_sm hjy_btn_ghost" data-hjy-cedit2="' + c.hjy_id + '">编辑</button> ' +
        '<button class="hjy_btn hjy_btn_sm hjy_btn_danger" data-hjy-cmdel="' + c.hjy_id + '">删除</button></td></tr>';
    }).join('') + '</tbody></table>';
    hjy_renderPagination('hjy_comment_pagination', hjy_d.total, hjy_loadComments);
    document.querySelectorAll('[data-hjy-cedit2]').forEach((b) => b.addEventListener('click', () => hjy_openCommentForm(Number(b.getAttribute('data-hjy-cedit2')))));
    document.querySelectorAll('[data-hjy-cmdel]').forEach((b) => b.addEventListener('click', () => hjy_deleteComment(Number(b.getAttribute('data-hjy-cmdel')))));
  }

  async function hjy_openCommentForm(id) {
    await hjy_ensureOptions();
    const c = id ? (hjy_commentCache.get(id) || {}) : {};
    const hjy_movieOptions = hjy_movies.map((m) =>
      '<option value="' + m.hjy_id + '"' + (Number(m.hjy_id) === Number(c.hjy_movie_id) ? ' selected' : '') + '>' +
      hjy.esc(m.hjy_title) + '</option>').join('');
    const hjy_userOptions = hjy_users.map((u) =>
      '<option value="' + u.hjy_id + '"' + (Number(u.hjy_id) === Number(c.hjy_user_id) ? ' selected' : '') + '>' +
      hjy.esc(u.hjy_username) + '</option>').join('');
    let hjy_ratingOptions = '';
    for (let i = 1; i <= 5; i++) {
      hjy_ratingOptions += '<option value="' + i + '"' + (Number(c.hjy_rating || 5) === i ? ' selected' : '') + '>' + i + ' 星</option>';
    }
    hjy_openModal(id ? '编辑评论' : '新增评论',
      '<div class="hjy_field"><label>电影 *</label><select class="hjy_input" id="hjy_f_cmovie">' + hjy_movieOptions + '</select></div>' +
      '<div class="hjy_field"><label>用户 *</label><select class="hjy_input" id="hjy_f_cuser">' + hjy_userOptions + '</select></div>' +
      '<div class="hjy_field"><label>评分</label><select class="hjy_input" id="hjy_f_ccrating">' + hjy_ratingOptions + '</select></div>' +
      '<div class="hjy_field"><label>内容 *</label><textarea class="hjy_input" id="hjy_f_ccontent" rows="3">' + hjy.esc(c.hjy_content || '') + '</textarea></div>' +
      '<button class="hjy_btn" type="submit">保存</button>'
    );
    document.getElementById('hjy_modal_form').addEventListener('submit', (e) => {
      e.preventDefault();
      hjy_saveComment(id);
    });
  }

  async function hjy_saveComment(id) {
    const hjy_body = {
      hjy_movie_id: Number(document.getElementById('hjy_f_cmovie').value),
      hjy_user_id: Number(document.getElementById('hjy_f_cuser').value),
      hjy_rating: Number(document.getElementById('hjy_f_ccrating').value) || 5,
      hjy_content: document.getElementById('hjy_f_ccontent').value.trim()
    };
    if (!hjy_body.hjy_movie_id || !hjy_body.hjy_user_id) { hjy.toast('电影与用户必选'); return; }
    if (!hjy_body.hjy_content) { hjy.toast('评论内容不能为空'); return; }
    const hjy_url = id ? '/api/admin/comment/' + id : '/api/admin/comment';
    const hjy_method = id ? 'PUT' : 'POST';
    const hjy_res = await hjy.request(hjy_url, { method: hjy_method, body: JSON.stringify(hjy_body) });
    hjy.toast(hjy_res.msg);
    if (hjy_res.code === 0) { hjy_closeModal(); hjy_loadComments(); }
  }

  async function hjy_deleteComment(id) {
    if (!confirm('确认删除该评论？')) return;
    const hjy_res = await hjy.request('/api/admin/comment/' + id, { method: 'DELETE' });
    hjy.toast(hjy_res.msg);
    if (hjy_res.code === 0) hjy_loadComments();
  }

  /* ===== 分类下拉缓存 ===== */
  async function hjy_ensureCategories() {
    if (hjy_categories.length) return;
    const hjy_res = await hjy.request('/api/category/list');
    if (hjy_res.code === 0) hjy_categories = hjy_res.data || [];
  }

  /* ===== 电影/用户下拉缓存（评论表单用） ===== */
  async function hjy_ensureOptions() {
    if (!hjy_movies.length) {
      const hjy_movieRes = await hjy.request('/api/admin/movie?page=1&size=200');
      if (hjy_movieRes.code === 0) hjy_movies = hjy_movieRes.data.list || [];
    }
    if (!hjy_users.length) {
      const hjy_userRes = await hjy.request('/api/admin/user?page=1&size=200');
      if (hjy_userRes.code === 0) hjy_users = hjy_userRes.data.list || [];
    }
  }

  /* ===== 搜索按钮 ===== */
  function hjy_bindSearch(btnId, kwId, entity, loader) {
    document.getElementById(btnId).addEventListener('click', () => {
      hjy_state[entity].kw = document.getElementById(kwId).value.trim();
      hjy_state[entity].page = 1;
      loader();
    });
    document.getElementById(kwId).addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { hjy_state[entity].kw = document.getElementById(kwId).value.trim(); hjy_state[entity].page = 1; loader(); }
    });
  }

  document.getElementById('hjy_movie_add_btn').addEventListener('click', () => hjy_openMovieForm(null));
  document.getElementById('hjy_category_add_btn').addEventListener('click', () => hjy_openCategoryForm(null, ''));
  document.getElementById('hjy_user_add_btn').addEventListener('click', () => hjy_openUserForm(null));
  document.getElementById('hjy_comment_add_btn').addEventListener('click', () => hjy_openCommentForm(null));
  hjy_bindSearch('hjy_movie_search_btn', 'hjy_movie_kw', 'movie', hjy_loadMovies);
  hjy_bindSearch('hjy_category_search_btn', 'hjy_category_kw', 'category', hjy_loadCategories);
  hjy_bindSearch('hjy_user_search_btn', 'hjy_user_kw', 'user', hjy_loadUsers);
  hjy_bindSearch('hjy_comment_search_btn', 'hjy_comment_kw', 'comment', hjy_loadComments);

  /* ===== 初始化 ===== */
  hjy_loadDashboard();
  hjy_loadMovies();
  hjy_loadCategories();
  hjy_loadUsers();
  hjy_loadComments();
})();
