/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
const express = require('express');
const hjy_homeController = require('../controllers/hjy_homeController');
const hjy_databaseController = require('../controllers/hjy_databaseController');
const hjy_movieController = require('../controllers/hjy_movieController');
const hjy_userController = require('../controllers/hjy_userController');
const hjy_commentController = require('../controllers/hjy_commentController');
const hjy_adminController = require('../controllers/hjy_adminController');
const hjy_aiController = require('../controllers/hjy_aiController');
const { hjy_requireAuth } = require('../middleware/hjy_authMiddleware');

const hjy_router = express.Router();

// 基础
hjy_router.get('/health', hjy_homeController.hjy_getHealth);
hjy_router.get('/database/defaults', hjy_databaseController.hjy_getDefaults);
hjy_router.post('/database/connect', hjy_databaseController.hjy_connectDatabase);

// 电影前台
hjy_router.get('/movie/list', hjy_movieController.hjy_list);
hjy_router.get('/movie/detail', hjy_movieController.hjy_detail);
hjy_router.get('/movie/search', hjy_movieController.hjy_search);
hjy_router.get('/movie/top250', hjy_movieController.hjy_top250);
hjy_router.get('/movie/hot', hjy_movieController.hjy_hot);
hjy_router.get('/movie/recommend', hjy_movieController.hjy_recommend);

// 分类
hjy_router.get('/category/list', hjy_movieController.hjy_categories);

// 评论
hjy_router.get('/comment/list', hjy_commentController.hjy_list);
hjy_router.post('/comment/add', hjy_requireAuth, hjy_commentController.hjy_add);

// 用户
hjy_router.post('/user/register', hjy_userController.hjy_register);
hjy_router.post('/user/login', hjy_userController.hjy_login);
hjy_router.get('/user/info', hjy_requireAuth, hjy_userController.hjy_info);
hjy_router.post('/user/behavior', hjy_requireAuth, hjy_userController.hjy_addBehavior);
hjy_router.get('/user/behavior', hjy_requireAuth, hjy_userController.hjy_listBehavior);
hjy_router.delete('/user/behavior', hjy_requireAuth, hjy_userController.hjy_removeBehavior);

// AI
hjy_router.post('/ai/summary', hjy_aiController.hjy_summary);
hjy_router.post('/ai/chat', hjy_aiController.hjy_chat);
hjy_router.post('/ai/search', hjy_aiController.hjy_smartSearch);

// 后台（统一鉴权）
hjy_router.use('/admin', hjy_requireAuth);
hjy_router.get('/admin/stat/overview', hjy_adminController.hjy_statOverview);
hjy_router.get('/admin/movie', hjy_adminController.hjy_listMovies);
hjy_router.post('/admin/movie', hjy_adminController.hjy_addMovie);
hjy_router.put('/admin/movie/:id', hjy_adminController.hjy_updateMovie);
hjy_router.delete('/admin/movie/:id', hjy_adminController.hjy_deleteMovie);
hjy_router.get('/admin/category', hjy_adminController.hjy_listCategories);
hjy_router.post('/admin/category', hjy_adminController.hjy_addCategory);
hjy_router.put('/admin/category/:id', hjy_adminController.hjy_updateCategory);
hjy_router.delete('/admin/category/:id', hjy_adminController.hjy_deleteCategory);
hjy_router.get('/admin/user', hjy_adminController.hjy_listUsers);
hjy_router.post('/admin/user', hjy_adminController.hjy_addUser);
hjy_router.put('/admin/user/:id', hjy_adminController.hjy_updateUser);
hjy_router.delete('/admin/user/:id', hjy_adminController.hjy_deleteUser);
hjy_router.get('/admin/comment', hjy_adminController.hjy_listComments);
hjy_router.post('/admin/comment', hjy_adminController.hjy_addComment);
hjy_router.put('/admin/comment/:id', hjy_adminController.hjy_updateComment);
hjy_router.delete('/admin/comment/:id', hjy_adminController.hjy_deleteComment);

module.exports = hjy_router;
