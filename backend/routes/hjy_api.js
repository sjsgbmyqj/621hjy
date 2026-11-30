/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
 */
const express = require('express');
const hjy_homeController = require('../controllers/hjy_homeController');

const hjy_router = express.Router();

hjy_router.get('/health', hjy_homeController.hjy_getHealth);

module.exports = hjy_router;
