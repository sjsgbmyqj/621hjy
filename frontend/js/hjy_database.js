/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
 */
(function hjy_initDatabasePage() {
  const hjy_form = document.getElementById('hjy_database_form');
  const hjy_userInput = document.getElementById('hjy_dbUser');
  const hjy_passwordInput = document.getElementById('hjy_dbPassword');
  const hjy_button = document.getElementById('hjy_connectButton');
  const hjy_result = document.getElementById('hjy_result');

  if (!hjy_form || !hjy_userInput || !hjy_passwordInput || !hjy_result) {
    console.error('hjy_database：页面元素缺失');
    return;
  }

  function hjy_showResult(hjy_success, hjy_message) {
    hjy_result.hidden = false;
    hjy_result.textContent = hjy_message;
    hjy_result.className = 'hjy_result ' + (hjy_success ? 'hjy_result_success' : 'hjy_result_error');
  }

  async function hjy_loadDefaults() {
    try {
      const hjy_response = await fetch('/api/database/defaults');
      const hjy_data = await hjy_response.json();
      console.log('hjy_database：默认配置响应', hjy_data);
      if (hjy_data.code === 0) {
        hjy_userInput.value = hjy_data.data.hjy_dbUser;
        hjy_passwordInput.value = hjy_data.data.hjy_dbPassword;
      } else {
        hjy_showResult(false, hjy_data.msg);
      }
    } catch (hjy_error) {
      console.error('hjy_database：获取默认配置失败', hjy_error);
      hjy_showResult(false, '获取默认配置失败：' + hjy_error.message);
    }
  }

  async function hjy_connect(hjy_event) {
    hjy_event.preventDefault();
    const hjy_payload = {
      hjy_dbUser: hjy_userInput.value.trim(),
      hjy_dbPassword: hjy_passwordInput.value
    };

    if (!hjy_payload.hjy_dbUser) {
      hjy_showResult(false, '请输入用户名');
      console.error('hjy_database：用户名为空');
      return;
    }

    hjy_button.disabled = true;
    hjy_button.textContent = '连接中...';
    hjy_showResult(true, '正在连接数据库，请稍候...');

    try {
      const hjy_response = await fetch('/api/database/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(hjy_payload)
      });
      const hjy_data = await hjy_response.json();
      console.log('hjy_database：连接响应', hjy_data);
      if (hjy_data.code === 0) {
        hjy_showResult(true, hjy_data.msg + '，MySQL 版本：' + hjy_data.data.hjy_version);
      } else {
        console.error('hjy_database：连接失败', hjy_data.msg);
        hjy_showResult(false, hjy_data.msg);
      }
    } catch (hjy_error) {
      console.error('hjy_database：请求失败', hjy_error);
      hjy_showResult(false, '请求失败：' + hjy_error.message);
    } finally {
      hjy_button.disabled = false;
      hjy_button.textContent = '连接数据库';
    }
  }

  hjy_form.addEventListener('submit', hjy_connect);
  hjy_loadDefaults();
})();
