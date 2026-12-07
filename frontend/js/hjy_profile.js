/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
(function () {
  const hjy = window.hjy;
  let hjy_tab = 'collect';
  let hjy_allBehaviors = [];

  if (!hjy.getToken()) { location.href = 'login.html'; return; }

  async function hjy_loadInfo() {
    const hjy_res = await hjy.request('/api/user/info');
    if (hjy_res.code === 0) {
      document.getElementById('hjy_profile_username').textContent = hjy_res.data.hjy_username;
      document.getElementById('hjy_profile_email').textContent =
        hjy_res.data.hjy_email || '未绑定邮箱';
    }
  }

  async function hjy_loadBehaviors() {
    const hjy_res = await hjy.request('/api/user/behavior');
    if (hjy_res.code !== 0) return;
    hjy_allBehaviors = hjy_res.data || [];
    hjy_renderBehaviors();
  }

  function hjy_renderBehaviors() {
    const hjy_list = hjy_allBehaviors.filter((b) => b.hjy_action_type === hjy_tab);
    const hjy_box = document.getElementById('hjy_behavior_list');
    if (!hjy_list.length) {
      hjy_box.innerHTML = '<div class="hjy_empty_tip">暂无记录</div>';
      return;
    }
    hjy_box.innerHTML = hjy_list.map((b) =>
      '<a class="hjy_rank_item" href="detail.html?id=' + b.hjy_id + '">' +
      '<img class="hjy_rank_poster" src="' + (b.hjy_cover_image || 'images/hjy_poster_1.svg') + '">' +
      '<div class="hjy_rank_info"><h3>' + hjy.esc(b.hjy_title) + '</h3>' +
      '<p>' + hjy.esc(b.hjy_category_name || '') + ' · ' + Number(b.hjy_rating).toFixed(1) + ' 分 · ' +
      hjy.esc((b.hjy_created_at || '').slice(0, 10)) + '</p></div></a>'
    ).join('');
  }

  document.querySelectorAll('#hjy_behavior_tabs .hjy_tab').forEach((b) => {
    b.addEventListener('click', () => {
      hjy_tab = b.getAttribute('data-hjy-tab');
      document.querySelectorAll('#hjy_behavior_tabs .hjy_tab').forEach((x) => {
        x.classList.toggle('hjy_active', x === b);
      });
      hjy_renderBehaviors();
    });
  });

  document.getElementById('hjy_logout_btn').addEventListener('click', () => {
    hjy.clearToken();
    location.href = 'index.html';
  });

  hjy_loadInfo();
  hjy_loadBehaviors();
})();
