/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
(function () {
  const hjy = window.hjy;
  const hjy_form = document.getElementById('hjy_login_form');
  const hjy_username = document.getElementById('hjy_username');
  const hjy_password = document.getElementById('hjy_password');
  const hjy_msg = document.getElementById('hjy_msg');
  const hjy_submit = document.getElementById('hjy_submit');

  function hjy_setErr(field, on) {
    const hjy_box = document.getElementById('hjy_field_' + field);
    hjy_box.classList.toggle('hjy_invalid', on);
  }

  hjy_form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const hjy_u = hjy_username.value.trim();
    const hjy_p = hjy_password.value;
    hjy_setErr('username', !hjy_u);
    hjy_setErr('password', !hjy_p);
    if (!hjy_u || !hjy_p) return;

    hjy_msg.className = 'hjy_form_msg';
    hjy_msg.textContent = '';
    hjy_submit.disabled = true;
    hjy_submit.textContent = '登录中…';
    try {
      const hjy_res = await hjy.request('/api/user/login', {
        method: 'POST',
        body: JSON.stringify({ hjy_username: hjy_u, hjy_password: hjy_p })
      });
      if (hjy_res.code === 0) {
        hjy.setToken(hjy_res.data.hjy_token);
        hjy.setUser(hjy_res.data.hjy_user);
        hjy_msg.className = 'hjy_form_msg hjy_ok';
        hjy_msg.textContent = '登录成功，正在跳转…';
        console.log('hjy_login：登录成功', hjy_res.data.hjy_user);
        setTimeout(() => { location.href = 'index.html'; }, 600);
      } else {
        hjy_msg.className = 'hjy_form_msg hjy_err';
        hjy_msg.textContent = hjy_res.msg;
        console.error('hjy_login：登录失败', hjy_res.msg);
      }
    } catch (hjy_error) {
      hjy_msg.className = 'hjy_form_msg hjy_err';
      hjy_msg.textContent = '请求失败：' + hjy_error.message;
      console.error('hjy_login：请求异常', hjy_error);
    } finally {
      hjy_submit.disabled = false;
      hjy_submit.textContent = '登 录';
    }
  });
})();
