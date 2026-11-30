/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
 */
const mysql = require('mysql2/promise');

let hjy_pool = null;

function hjy_getPool() {
  if (!hjy_pool) {
    hjy_pool = mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10
    });
  }
  return hjy_pool;
}

async function hjy_query(hjy_sql, hjy_params = []) {
  const [hjy_rows] = await hjy_getPool().execute(hjy_sql, hjy_params);
  return hjy_rows;
}

module.exports = { hjy_getPool, hjy_query };
