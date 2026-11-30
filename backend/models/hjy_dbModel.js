/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
 */
const { hjy_query } = require('../config/hjy_db');

async function hjy_checkConnection() {
  return hjy_query('SELECT 1 AS hjy_ok');
}

module.exports = { hjy_checkConnection };
