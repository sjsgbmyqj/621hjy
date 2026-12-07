/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
const { hjy_query } = require('../config/hjy_db');

async function hjy_listCategories() {
  return hjy_query('SELECT * FROM hjy_category ORDER BY hjy_id ASC');
}

module.exports = { hjy_listCategories };
