/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const hjy_apiRouter = require('./routes/hjy_api');

const hjy_server = express();
const hjy_port = 9621;

hjy_server.use(cors({ origin: '*' }));
hjy_server.use(express.json());
hjy_server.use(express.urlencoded({ extended: true }));

hjy_server.use('/api', hjy_apiRouter);
hjy_server.use(express.static(path.join(__dirname, '..', 'frontend')));

hjy_server.listen(hjy_port, () => {
  console.log(`hjy_server 已启动：http://localhost:${hjy_port}`);
});
