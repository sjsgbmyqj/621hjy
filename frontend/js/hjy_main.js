/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
 */
(function hjy_initCanvas() {
  const hjy_canvas = document.getElementById('hjy_canvas');
  if (!hjy_canvas) {
    console.error('hjy_main：未找到 canvas 元素');
    return;
  }

  const hjy_context = hjy_canvas.getContext('2d');
  // 配色沿用站点主色（豆瓣绿），保证与页面风格统一
  const hjy_colors = ['0, 169, 79', '0, 112, 60', '120, 190, 150'];
  const hjy_linkAlpha = 0.22;
  const hjy_particleAlpha = 0.5;
  const hjy_particleAlphaNear = 0.85;
  const hjy_particleTotal = 56;
  const hjy_linkDistance = 150;
  let hjy_width = 0;
  let hjy_height = 0;
  let hjy_particles = [];
  let hjy_frame = null;
  const hjy_mouse = { x: -1000, y: -1000 };

  function hjy_resize() {
    const hjy_ratio = window.devicePixelRatio || 1;
    hjy_width = window.innerWidth;
    hjy_height = window.innerHeight;
    hjy_canvas.width = Math.floor(hjy_width * hjy_ratio);
    hjy_canvas.height = Math.floor(hjy_height * hjy_ratio);
    hjy_context.setTransform(hjy_ratio, 0, 0, hjy_ratio, 0, 0);
    hjy_createParticles();
  }

  function hjy_createParticles() {
    hjy_particles = [];
    for (let hjy_index = 0; hjy_index < hjy_particleTotal; hjy_index += 1) {
      hjy_particles.push({
        x: Math.random() * hjy_width,
        y: Math.random() * hjy_height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.6 + 0.8,
        color: hjy_colors[Math.floor(Math.random() * hjy_colors.length)]
      });
    }
  }

  function hjy_moveParticles() {
    hjy_particles.forEach((hjy_particle) => {
      hjy_particle.x += hjy_particle.vx;
      hjy_particle.y += hjy_particle.vy;
      if (hjy_particle.x < 0 || hjy_particle.x > hjy_width) hjy_particle.vx *= -1;
      if (hjy_particle.y < 0 || hjy_particle.y > hjy_height) hjy_particle.vy *= -1;
    });
  }

  function hjy_drawLinks() {
    for (let hjy_i = 0; hjy_i < hjy_particles.length; hjy_i += 1) {
      for (let hjy_j = hjy_i + 1; hjy_j < hjy_particles.length; hjy_j += 1) {
        const hjy_a = hjy_particles[hjy_i];
        const hjy_b = hjy_particles[hjy_j];
        const hjy_dx = hjy_a.x - hjy_b.x;
        const hjy_dy = hjy_a.y - hjy_b.y;
        const hjy_distance = Math.sqrt(hjy_dx * hjy_dx + hjy_dy * hjy_dy);
        if (hjy_distance < hjy_linkDistance) {
          const hjy_alpha = (1 - hjy_distance / hjy_linkDistance) * hjy_linkAlpha;
          hjy_context.strokeStyle = `rgba(${hjy_a.color}, ${hjy_alpha})`;
          hjy_context.lineWidth = 0.8;
          hjy_context.beginPath();
          hjy_context.moveTo(hjy_a.x, hjy_a.y);
          hjy_context.lineTo(hjy_b.x, hjy_b.y);
          hjy_context.stroke();
        }
      }
    }
  }

  function hjy_drawParticles() {
    hjy_particles.forEach((hjy_particle) => {
      const hjy_mouseDistance = Math.hypot(hjy_particle.x - hjy_mouse.x, hjy_particle.y - hjy_mouse.y);
      const hjy_alpha = hjy_mouseDistance < 150 ? hjy_particleAlphaNear : hjy_particleAlpha;
      hjy_context.fillStyle = `rgba(${hjy_particle.color}, ${hjy_alpha})`;
      hjy_context.beginPath();
      hjy_context.arc(hjy_particle.x, hjy_particle.y, hjy_particle.r, 0, Math.PI * 2);
      hjy_context.fill();
    });
  }

  function hjy_render() {
    hjy_context.clearRect(0, 0, hjy_width, hjy_height);
    hjy_moveParticles();
    hjy_drawLinks();
    hjy_drawParticles();
    hjy_frame = window.requestAnimationFrame(hjy_render);
  }

  window.addEventListener('resize', hjy_resize);
  window.addEventListener('mousemove', (hjy_event) => {
    hjy_mouse.x = hjy_event.clientX;
    hjy_mouse.y = hjy_event.clientY;
  });
  window.addEventListener('mouseout', () => {
    hjy_mouse.x = -1000;
    hjy_mouse.y = -1000;
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && hjy_frame) {
      window.cancelAnimationFrame(hjy_frame);
      hjy_frame = null;
    } else if (!document.hidden && !hjy_frame) {
      hjy_render();
    }
  });

  hjy_resize();
  hjy_render();
  console.log('hjy_main：canvas 背景动画已初始化');
})();
