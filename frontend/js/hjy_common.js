/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 * 公共脚本：请求封装、登录态、导航渲染、通用组件
 */
(function () {
  const HJY_TOKEN_KEY = 'hjy_token';
  const HJY_USER_KEY = 'hjy_user';

  function hjy_getToken() { return localStorage.getItem(HJY_TOKEN_KEY) || ''; }
  function hjy_setToken(t) { localStorage.setItem(HJY_TOKEN_KEY, t); }
  function hjy_clearToken() { localStorage.removeItem(HJY_TOKEN_KEY); localStorage.removeItem(HJY_USER_KEY); }
  function hjy_getUser() {
    try { return JSON.parse(localStorage.getItem(HJY_USER_KEY) || 'null'); } catch (e) { return null; }
  }
  function hjy_setUser(u) { localStorage.setItem(HJY_USER_KEY, JSON.stringify(u)); }

  async function hjy_request(url, options) {
    const hjy_opts = options || {};
    hjy_opts.headers = hjy_opts.headers || {};
    const hjy_token = hjy_getToken();
    if (hjy_token) hjy_opts.headers.Authorization = 'Bearer ' + hjy_token;
    if (hjy_opts.body && !hjy_opts.headers['Content-Type']) {
      hjy_opts.headers['Content-Type'] = 'application/json';
    }
    const hjy_response = await fetch(url, hjy_opts);
    const hjy_data = await hjy_response.json();
    console.log('hjy_request：', url, hjy_data);
    if (hjy_data.code === 401) {
      hjy_clearToken();
      if (!location.pathname.endsWith('login.html')) {
        location.href = 'login.html';
      }
    }
    return hjy_data;
  }

  function hjy_esc(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function hjy_stars(rating) {
    const n = Number(rating) || 0;
    const filled = Math.round(n / 2);
    let html = '';
    for (let i = 1; i <= 5; i++) {
      html += '<span class="hjy_star" style="color:' + (i <= filled ? 'var(--hjy_rating)' : '#e0e0e0') + '">★</span>';
    }
    return html;
  }

  const HJY_GRADIENTS = [
    ['#1a2a6c', '#b21f1f'], ['#0f2027', '#2c5364'], ['#3a1c71', '#d76d77'],
    ['#004e92', '#000428'], ['#fc5c7d', '#6a82fb'], ['#f7971e', '#ffd200'],
    ['#b31217', '#e52d27'], ['#00b4db', '#0083b0']
  ];

  function hjy_poster(m, cls) {
    const hjy_g = HJY_GRADIENTS[(Number(m.hjy_id) || 1) % HJY_GRADIENTS.length];
    const hjy_cover = m.hjy_cover_image || ('images/hjy_poster_' + ((Number(m.hjy_id) % 8) || 1) + '.svg');
    return '<div class="' + cls + ' hjy_poster" style="background:linear-gradient(150deg,' + hjy_g[0] + ',' + hjy_g[1] + ')">' +
      '<img class="hjy_poster_img" src="' + hjy_esc(hjy_cover) + '" alt="' + hjy_esc(m.hjy_title) + '" loading="lazy" onerror="this.remove()">' +
      '<span class="hjy_poster_title">' + hjy_esc(m.hjy_title) + '</span>' +
      '<span class="hjy_poster_sub">' + hjy_esc(m.hjy_category_name || '') + '</span>' +
      '</div>';
  }

  function hjy_movieCard(m) {
    return '<a class="hjy_movie_card" href="detail.html?id=' + m.hjy_id + '">' +
      hjy_poster(m, 'hjy_movie_poster') +
      '<div class="hjy_movie_card_body">' +
      '<h3 class="hjy_movie_title">' + hjy_esc(m.hjy_title) + '</h3>' +
      '<div class="hjy_movie_meta"><span>' + hjy_stars(m.hjy_rating) + '</span>' +
      '<span class="hjy_rating_num">' + Number(m.hjy_rating).toFixed(1) + '</span></div>' +
      '</div></a>';
  }

  function hjy_renderNav() {
    const hjy_box = document.getElementById('hjy_nav_user');
    if (!hjy_box) return;
    const hjy_user = hjy_getUser();
    if (hjy_user) {
      hjy_box.innerHTML =
        '<a class="hjy_user_name" href="profile.html"><i class="iconfont icon-wode"></i> ' + hjy_esc(hjy_user.hjy_username) + '</a>' +
        '<a class="hjy_link" href="javascript:;" id="hjy_logout">退出</a>';
      const hjy_logout = document.getElementById('hjy_logout');
      if (hjy_logout) hjy_logout.addEventListener('click', hjy_doLogout);
    } else {
      hjy_box.innerHTML =
        '<a class="hjy_link" href="login.html">登录</a>' +
        '<a class="hjy_link" href="register.html">注册</a>';
    }
    // 高亮当前导航
    const hjy_page = document.body.getAttribute('data-hjy-page') || '';
    document.querySelectorAll('[data-hjy-nav]').forEach((a) => {
      if (a.getAttribute('data-hjy-nav') === hjy_page) a.classList.add('hjy_active');
    });
  }

  function hjy_doLogout() {
    hjy_clearToken();
    location.href = 'index.html';
  }

  window.hjy_goSearch = function (event) {
    if (event) event.preventDefault();
    const hjy_input = document.getElementById('hjy_nav_kw');
    const kw = (hjy_input ? hjy_input.value : '').trim();
    if (kw) location.href = 'search.html?kw=' + encodeURIComponent(kw);
  };

  function hjy_toast(msg) {
    let hjy_t = document.getElementById('hjy_toast');
    if (!hjy_t) {
      hjy_t = document.createElement('div');
      hjy_t.id = 'hjy_toast';
      hjy_t.className = 'hjy_toast';
      document.body.appendChild(hjy_t);
    }
    hjy_t.textContent = msg;
    hjy_t.style.display = 'block';
    clearTimeout(hjy_t._timer);
    hjy_t._timer = setTimeout(() => { hjy_t.style.display = 'none'; }, 2000);
  }

  function hjy_initTotop() {
    let hjy_btn = document.getElementById('hjy_totop');
    if (!hjy_btn) {
      hjy_btn = document.createElement('button');
      hjy_btn.id = 'hjy_totop';
      hjy_btn.className = 'hjy_totop';
      hjy_btn.innerHTML = '↑';
      document.body.appendChild(hjy_btn);
      hjy_btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) hjy_btn.classList.add('hjy_show');
      else hjy_btn.classList.remove('hjy_show');
    });
  }

  /* 滚动入场：区块淡入上移 + 卡片依次弹入（IntersectionObserver 触发） */
  const HJY_REVEAL_SELECTOR = '.hjy_section';

  function hjy_initReveal() {
    if (!('IntersectionObserver' in window)) return;
    const hjy_observer = new IntersectionObserver((hjy_entries) => {
      hjy_entries.forEach((hjy_entry) => {
        if (!hjy_entry.isIntersecting) return;
        hjy_entry.target.classList.add('hjy_reveal_in');
        hjy_observer.unobserve(hjy_entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    function hjy_scanReveal() {
      document.querySelectorAll(HJY_REVEAL_SELECTOR).forEach((hjy_el) => {
        if (hjy_el.getAttribute('data-hjy-reveal')) return;
        hjy_el.setAttribute('data-hjy-reveal', '1');
        hjy_el.classList.add('hjy_reveal');
        const hjy_inView = hjy_el.getBoundingClientRect().top < window.innerHeight * 0.92;
        if (hjy_inView) {
          // 首屏区块下一帧入场，保证过渡动画可见
          window.requestAnimationFrame(() => hjy_el.classList.add('hjy_reveal_in'));
        } else {
          hjy_observer.observe(hjy_el);
        }
      });
    }

    hjy_scanReveal();
    // 列表由接口异步渲染，DOM 变化后重新扫描（只监听结构变化，避免循环）
    if ('MutationObserver' in window) {
      new MutationObserver(hjy_scanReveal).observe(document.body, { childList: true, subtree: true });
    }
    // 兜底：任何异常情况下视口内元素 1.5s 后强制显示，避免内容不可见
    setTimeout(() => {
      document.querySelectorAll('.hjy_reveal:not(.hjy_reveal_in)').forEach((hjy_el) => {
        if (hjy_el.getBoundingClientRect().top < window.innerHeight) {
          hjy_el.classList.add('hjy_reveal_in');
        }
      });
    }, 1500);
  }

  window.hjy = {
    getToken: hjy_getToken, setToken: hjy_setToken, clearToken: hjy_clearToken,
    getUser: hjy_getUser, setUser: hjy_setUser,
    request: hjy_request, esc: hjy_esc, stars: hjy_stars, movieCard: hjy_movieCard, poster: hjy_poster,
    renderNav: hjy_renderNav, toast: hjy_toast, initTotop: hjy_initTotop, initReveal: hjy_initReveal
  };

  document.addEventListener('DOMContentLoaded', () => {
    hjy_renderNav();
    hjy_initTotop();
    hjy_initReveal();
  });
})();
