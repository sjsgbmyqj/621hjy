/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
 */
const mysql = require('mysql2/promise');

async function hjy_testConnection(hjy_dbUser, hjy_dbPassword) {
  const hjy_connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    user: hjy_dbUser,
    password: hjy_dbPassword
  });

  try {
    const [hjy_rows] = await hjy_connection.execute('SELECT VERSION() AS hjy_version');
    return hjy_rows[0];
  } finally {
    await hjy_connection.end();
  }
}

module.exports = { hjy_testConnection };
