/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
 */
const hjy_databaseModel = require('../models/hjy_databaseModel');

function hjy_getDefaults(hjy_request, hjy_response) {
  hjy_response.json({
    code: 0,
    msg: '获取默认配置成功',
    data: {
      hjy_dbUser: process.env.DB_USER || '',
      hjy_dbPassword: process.env.DB_PASSWORD || ''
    }
  });
}

async function hjy_connectDatabase(hjy_request, hjy_response) {
  const hjy_dbUser = String(hjy_request.body.hjy_dbUser || '').trim();
  const hjy_dbPassword = String(hjy_request.body.hjy_dbPassword === undefined ? '' : hjy_request.body.hjy_dbPassword);

  if (!hjy_dbUser) {
    hjy_response.status(400).json({ code: 1, msg: '请输入用户名', data: {} });
    return;
  }

  try {
    const hjy_result = await hjy_databaseModel.hjy_testConnection(hjy_dbUser, hjy_dbPassword);
    console.log('hjy_database：数据库连接成功', hjy_result);
    hjy_response.json({
      code: 0,
      msg: '数据库连接成功',
      data: { hjy_dbUser, hjy_version: hjy_result.hjy_version }
    });
  } catch (hjy_error) {
    console.error('hjy_database：数据库连接失败', hjy_error.message);
    hjy_response.status(500).json({
      code: 2,
      msg: '数据库连接失败：' + hjy_error.message,
      data: {}
    });
  }
}

module.exports = { hjy_getDefaults, hjy_connectDatabase };
