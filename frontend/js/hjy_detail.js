/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
(function () {
  const hjy = window.hjy;
  const hjy_params = new URLSearchParams(location.search);
  const hjy_movieId = Number(hjy_params.get('id'));
  let hjy_categoryId = null;
  const hjy_actions = { want: false, collect: false, watched: false };

  if (!hjy_movieId) {
    document.getElementById('hjy_detail_main').innerHTML = '<div class="hjy_empty_tip">缺少电影 id，请从列表页进入</div>';
    return;
  }

  async function hjy_loadDetail() {
    const hjy_res = await hjy.request('/api/movie/detail?id=' + hjy_movieId);
    if (hjy_res.code !== 0) {
      document.getElementById('hjy_detail_main').innerHTML = '<div class="hjy_empty_tip">' + hjy_res.msg + '</div>';
      return;
    }
    const m = hjy_res.data;
    hjy_categoryId = m.hjy_category_id;
    document.title = m.hjy_title + ' · 豆瓣电影';
    document.getElementById('hjy_detail_main').innerHTML =
      '<div class="hjy_detail_top">' +
      hjy.poster(m, 'hjy_detail_poster') +
      '<div class="hjy_detail_info">' +
      '<h1>' + hjy.esc(m.hjy_title) + '</h1>' +
      '<div class="hjy_detail_sub">' + hjy.esc(m.hjy_original_title || '') + '（' + hjy.esc(m.hjy_release_date ? m.hjy_release_date.slice(0, 10) : '') + '）</div>' +
      '<div class="hjy_detail_rating"><span class="hjy_big">' + Number(m.hjy_rating).toFixed(1) + '</span>' +
      '<div>' + hjy.stars(m.hjy_rating) + '<div style="font-size:12px;color:var(--hjy_muted)">' + (m.hjy_rating_count || 0) + ' 人评价</div></div></div>' +
      '<ul class="hjy_info_list">' +
      '<li><b>导演</b>' + hjy.esc(m.hjy_director || '未知') + '</li>' +
      '<li><b>主演</b>' + hjy.esc(m.hjy_actors || '未知') + '</li>' +
      '<li><b>类型</b>' + hjy.esc(m.hjy_category_name || '') + '</li>' +
      '<li><b>地区</b>' + hjy.esc(m.hjy_region || '') + '</li>' +
      '<li><b>语言</b>' + hjy.esc(m.hjy_language || '') + '</li>' +
      '<li><b>片长</b>' + (m.hjy_duration || '未知') + ' 分钟</li>' +
      '</ul>' +
      '<div class="hjy_actions">' +
      '<button class="hjy_btn hjy_btn_ghost" data-hjy-act="want"><i class="iconfont icon-lishi"></i>想看</button>' +
      '<button class="hjy_btn hjy_btn_ghost" data-hjy-act="collect"><i class="iconfont icon-shoucang"></i>收藏</button>' +
      '<button class="hjy_btn hjy_btn_ghost" data-hjy-act="watched"><i class="iconfont icon-liulan"></i>看过</button>' +
      '</div></div></div>' +
      '<div class="hjy_desc"><h3>剧情简介</h3><p>' + hjy.esc(m.hjy_description || '暂无简介') + '</p></div>' +
      '<div class="hjy_desc"><h3>短评（<span id="hjy_comment_count">0</span>）</h3>' +
      '<div class="hjy_comment_form"><textarea id="hjy_comment_content" placeholder="写下你的短评…"></textarea>' +
      '<button class="hjy_btn" id="hjy_comment_submit">发表</button></div>' +
      '<div id="hjy_comment_list"></div></div>';

    document.querySelectorAll('[data-hjy-act]').forEach((b) => {
      b.addEventListener('click', () => hjy_doAction(b.getAttribute('data-hjy-act')));
    });
    document.getElementById('hjy_comment_submit').addEventListener('click', hjy_addComment);

    hjy_loadActionState();
    hjy_loadComments();
    hjy_loadRelated();
    hjy_loadAiSummary();
  }

  function hjy_refreshActions() {
    document.querySelectorAll('[data-hjy-act]').forEach((b) => {
      b.classList.toggle('hjy_active', !!hjy_actions[b.getAttribute('data-hjy-act')]);
    });
  }

  async function hjy_loadActionState() {
    if (!hjy.getToken()) return;
    const hjy_res = await hjy.request('/api/user/behavior');
    if (hjy_res.code !== 0) return;
    (hjy_res.data || []).forEach((b) => {
      if (Number(b.hjy_id) === hjy_movieId && Object.prototype.hasOwnProperty.call(hjy_actions, b.hjy_action_type)) {
        hjy_actions[b.hjy_action_type] = true;
      }
    });
    hjy_refreshActions();
  }

  async function hjy_doAction(action) {
    if (!hjy.getToken()) { location.href = 'login.html'; return; }
    const hjy_on = !hjy_actions[action];
    const hjy_res = hjy_on
      ? await hjy.request('/api/user/behavior', { method: 'POST', body: JSON.stringify({ hjy_movieId, hjy_actionType: action }) })
      : await hjy.request('/api/user/behavior?hjy_movieId=' + hjy_movieId + '&hjy_actionType=' + action, { method: 'DELETE' });
    if (hjy_res.code === 0) {
      hjy_actions[action] = hjy_on;
      hjy_refreshActions();
      hjy.toast(hjy_on ? '已添加' : '已取消');
    } else {
      hjy.toast(hjy_res.msg);
    }
  }

  async function hjy_loadComments() {
    const hjy_res = await hjy.request('/api/comment/list?movieId=' + hjy_movieId);
    if (hjy_res.code !== 0) return;
    const hjy_list = hjy_res.data || [];
    document.getElementById('hjy_comment_count').textContent = hjy_list.length;
    document.getElementById('hjy_comment_list').innerHTML = hjy_list.map((c) =>
      '<div class="hjy_comment_item">' +
      '<div class="hjy_comment_head"><b>' + hjy.esc(c.hjy_username || '匿名') + '</b>' +
      '<span>' + hjy.stars(c.hjy_rating) + '</span>' +
      '<span>' + hjy.esc((c.hjy_created_at || '').slice(0, 10)) + '</span></div>' +
      '<p>' + hjy.esc(c.hjy_content) + '</p></div>'
    ).join('') || '<div class="hjy_empty_tip">暂无评论</div>';
  }

  async function hjy_addComment() {
    if (!hjy.getToken()) { location.href = 'login.html'; return; }
    const hjy_content = document.getElementById('hjy_comment_content').value.trim();
    if (!hjy_content) { hjy.toast('评论内容不能为空'); return; }
    const hjy_res = await hjy.request('/api/comment/add', {
      method: 'POST', body: JSON.stringify({ hjy_movieId, hjy_content, hjy_rating: 5 })
    });
    if (hjy_res.code === 0) {
      document.getElementById('hjy_comment_content').value = '';
      hjy_loadComments();
    }
    hjy.toast(hjy_res.msg);
  }

  async function hjy_loadRelated() {
    if (!hjy_categoryId) return;
    const hjy_res = await hjy.request('/api/movie/list?categoryId=' + hjy_categoryId + '&size=4');
    if (hjy_res.code !== 0) return;
    const hjy_list = (hjy_res.data.hjy_list || []).filter((m) => m.hjy_id !== hjy_movieId).slice(0, 3);
    document.getElementById('hjy_related').innerHTML =
      hjy_list.map((m) =>
        '<a class="hjy_rank_item" href="detail.html?id=' + m.hjy_id + '" style="padding:8px;margin-bottom:6px;">' +
        hjy.poster(m, 'hjy_rank_poster hjy_poster_sm') +
        '<div class="hjy_rank_info"><h3 style="font-size:14px;">' + hjy.esc(m.hjy_title) + '</h3>' +
        '<p>' + Number(m.hjy_rating).toFixed(1) + ' 分 · ' + hjy.esc(m.hjy_category_name || '') + '</p></div></a>'
      ).join('') || '<div class="hjy_empty_tip">暂无相关推荐</div>';
  }

  async function hjy_loadAiSummary() {
    const hjy_box = document.getElementById('hjy_ai_summary');
    const hjy_res = await hjy.request('/api/ai/summary', {
      method: 'POST', body: JSON.stringify({ hjy_movieId })
    });
    if (hjy_res.code === 0) hjy_box.textContent = hjy_res.data.hjy_content;
    else hjy_box.textContent = '推荐语生成失败，请稍后重试';
  }

  async function hjy_sendAiChat() {
    const hjy_input = document.getElementById('hjy_ai_question');
    const hjy_question = hjy_input.value.trim();
    if (!hjy_question) return;
    const hjy_log = document.getElementById('hjy_ai_chat_log');
    hjy_log.innerHTML += '<div class="hjy_ai_msg hjy_user">' + hjy.esc(hjy_question) + '</div>';
    hjy_input.value = '';
    hjy_log.innerHTML += '<div class="hjy_ai_msg hjy_bot">思考中…</div>';
    hjy_log.scrollTop = hjy_log.scrollHeight;
    const hjy_res = await hjy.request('/api/ai/chat', {
      method: 'POST', body: JSON.stringify({ hjy_movieId, hjy_question })
    });
    hjy_log.removeChild(hjy_log.lastChild);
    hjy_log.innerHTML += '<div class="hjy_ai_msg hjy_bot">' +
      (hjy_res.code === 0 ? hjy.esc(hjy_res.data.hjy_content) : hjy.esc(hjy_res.msg)) + '</div>';
    hjy_log.scrollTop = hjy_log.scrollHeight;
  }

  document.getElementById('hjy_ai_send').addEventListener('click', hjy_sendAiChat);
  document.getElementById('hjy_ai_question').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') hjy_sendAiChat();
  });

  hjy_loadDetail();
})();
