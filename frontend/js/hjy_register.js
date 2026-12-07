/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 * 注册页：表单校验 + canvas 图形验证码
 */
(function () {
  const hjy = window.hjy;
  const hjy_form = document.getElementById('hjy_register_form');
  const hjy_submit = document.getElementById('hjy_submit');
  const hjy_msg = document.getElementById('hjy_msg');
  const hjy_canvas = document.getElementById('hjy_captcha_canvas');
  let hjy_captchaCode = '';

  function hjy_drawCaptcha() {
    const hjy_ctx = hjy_canvas.getContext('2d');
    const hjy_chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    hjy_captchaCode = '';
    for (let i = 0; i < 4; i++) hjy_captchaCode += hjy_chars[Math.floor(Math.random() * hjy_chars.length)];
    hjy_ctx.clearRect(0, 0, 110, 42);
    hjy_ctx.fillStyle = '#f2f3f5';
    hjy_ctx.fillRect(0, 0, 110, 42);
    for (let i = 0; i < 4; i++) {
      hjy_ctx.strokeStyle = 'rgba(0,169,79,0.3)';
      hjy_ctx.beginPath();
      hjy_ctx.moveTo(Math.random() * 110, Math.random() * 42);
      hjy_ctx.lineTo(Math.random() * 110, Math.random() * 42);
      hjy_ctx.stroke();
    }
    for (let i = 0; i < 4; i++) {
      hjy_ctx.fillStyle = '#' + Math.floor(Math.random() * 0x777777 + 0x333333).toString(16);
      hjy_ctx.font = 'bold 22px Arial';
      hjy_ctx.textBaseline = 'middle';
      hjy_ctx.fillText(hjy_captchaCode[i], 14 + i * 24, 20 + Math.random() * 6);
    }
  }

  hjy_canvas.addEventListener('click', hjy_drawCaptcha);
  hjy_drawCaptcha();

  function hjy_setErr(field, on) {
    document.getElementById('hjy_field_' + field).classList.toggle('hjy_invalid', on);
  }

  hjy_form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const hjy_u = document.getElementById('hjy_username').value.trim();
    const hjy_email = document.getElementById('hjy_email').value.trim();
    const hjy_p = document.getElementById('hjy_password').value;
    const hjy_confirm = document.getElementById('hjy_confirm').value;
    const hjy_captcha = document.getElementById('hjy_captcha').value.trim().toUpperCase();

    const hjy_okUser = /^[a-zA-Z0-9_]{3,20}$/.test(hjy_u);
    const hjy_okEmail = !hjy_email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(hjy_email);
    const hjy_okPass = hjy_p.length >= 6;
    const hjy_okConfirm = hjy_p === hjy_confirm;
    const hjy_okCaptcha = hjy_captcha === hjy_captchaCode;

    hjy_setErr('username', !hjy_okUser);
    hjy_setErr('email', !hjy_okEmail);
    hjy_setErr('password', !hjy_okPass);
    hjy_setErr('confirm', !hjy_okConfirm);
    hjy_setErr('captcha', !hjy_okCaptcha);

    if (!(hjy_okUser && hjy_okEmail && hjy_okPass && hjy_okConfirm && hjy_okCaptcha)) {
      if (!hjy_okCaptcha) hjy_drawCaptcha();
      return;
    }

    hjy_msg.className = 'hjy_form_msg';
    hjy_msg.textContent = '';
    hjy_submit.disabled = true;
    hjy_submit.textContent = '注册中…';
    try {
      const hjy_res = await hjy.request('/api/user/register', {
        method: 'POST',
        body: JSON.stringify({ hjy_username: hjy_u, hjy_password: hjy_p, hjy_email: hjy_email })
      });
      if (hjy_res.code === 0) {
        hjy_msg.className = 'hjy_form_msg hjy_ok';
        hjy_msg.textContent = '注册成功，正在跳转登录…';
        console.log('hjy_register：注册成功', hjy_u);
        setTimeout(() => { location.href = 'login.html'; }, 800);
      } else {
        hjy_msg.className = 'hjy_form_msg hjy_err';
        hjy_msg.textContent = hjy_res.msg;
        hjy_drawCaptcha();
        console.error('hjy_register：注册失败', hjy_res.msg);
      }
    } catch (hjy_error) {
      hjy_msg.className = 'hjy_form_msg hjy_err';
      hjy_msg.textContent = '请求失败：' + hjy_error.message;
      console.error('hjy_register：请求异常', hjy_error);
    } finally {
      hjy_submit.disabled = false;
      hjy_submit.textContent = '注 册';
    }
  });
})();
