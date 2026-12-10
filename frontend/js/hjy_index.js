/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
(function () {
  const hjy = window.hjy;

  async function hjy_loadHot() {
    const hjy_res = await hjy.request('/api/movie/hot');
    if (hjy_res.code !== 0) return;
    const hjy_movies = hjy_res.data || [];
    hjy_renderCarousel(hjy_movies.slice(0, 5));
    const hjy_grid = document.getElementById('hjy_hot_grid');
    hjy_grid.innerHTML = hjy_movies.map(hjy.movieCard).join('');
  }

  function hjy_renderCarousel(hjy_movies) {
    const hjy_track = document.getElementById('hjy_carousel_track');
    const hjy_dots = document.getElementById('hjy_carousel_dots');
    if (!hjy_movies.length) return;
    hjy_track.innerHTML = hjy_movies.map((m) =>
      '<div class="hjy_carousel_item">' +
      '<div class="hjy_carousel_bg" style="background-image:url(' + (m.hjy_cover_image || 'images/hjy_poster_1.jpg') + '),linear-gradient(135deg, #1a2a6c, #b21f1f)"></div>' +
      '<div class="hjy_carousel_info">' +
      '<h2>' + hjy.esc(m.hjy_title) + '</h2>' +
      '<p>' + hjy.esc(m.hjy_description || '') + '</p>' +
      '<span class="hjy_stars">' + hjy.stars(m.hjy_rating) + '</span> ' +
      '<span class="hjy_rating_num">' + Number(m.hjy_rating).toFixed(1) + '</span>' +
      '</div></div>'
    ).join('');
    hjy_dots.innerHTML = hjy_movies.map((_, i) =>
      '<span class="hjy_carousel_dot' + (i === 0 ? ' hjy_active' : '') + '" data-hjy-index="' + i + '"></span>'
    ).join('');

    let hjy_index = 0;
    const hjy_items = hjy_track.children.length;
    function hjy_go(i) {
      hjy_index = i;
      hjy_track.style.transform = 'translateX(-' + (i * 100) + '%)';
      document.querySelectorAll('.hjy_carousel_dot').forEach((d, di) => {
        d.classList.toggle('hjy_active', di === i);
      });
    }
    document.querySelectorAll('.hjy_carousel_dot').forEach((d) => {
      d.addEventListener('click', () => hjy_go(Number(d.getAttribute('data-hjy-index'))));
    });
    setInterval(() => hjy_go((hjy_index + 1) % hjy_items), 4000);
  }

  async function hjy_loadRecommend() {
    const hjy_user = hjy.getUser();
    const hjy_userId = hjy_user ? hjy_user.hjy_id : 0;
    const hjy_res = await hjy.request('/api/movie/recommend?userId=' + hjy_userId + '&size=10');
    if (hjy_res.code !== 0) return;
    const hjy_grid = document.getElementById('hjy_recommend_grid');
    hjy_grid.innerHTML = (hjy_res.data || []).map(hjy.movieCard).join('');
  }

  async function hjy_loadTop() {
    const hjy_res = await hjy.request('/api/movie/top250');
    if (hjy_res.code !== 0) return;
    const hjy_grid = document.getElementById('hjy_top_grid');
    hjy_grid.innerHTML = (hjy_res.data || []).slice(0, 5).map(hjy.movieCard).join('');
  }

  hjy_loadHot();
  hjy_loadRecommend();
  hjy_loadTop();
})();
