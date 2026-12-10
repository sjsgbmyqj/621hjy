/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
const hjy_userModel = require('../models/hjy_userModel');
const hjy_behaviorModel = require('../models/hjy_behaviorModel');
const { hjy_verifyPassword, hjy_createToken } = require('../config/hjy_auth');

const HJY_USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;
const HJY_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function hjy_register(hjy_req, hjy_res) {
  try {
    const hjy_username = String(hjy_req.body.hjy_username || '').trim();
    const hjy_password = String(hjy_req.body.hjy_password || '');
    const hjy_email = String(hjy_req.body.hjy_email || '').trim();

    if (!HJY_USERNAME_RE.test(hjy_username)) {
      hjy_res.status(400).json({ code: 1, msg: '用户名须为 3-20 位字母/数字/下划线', data: {} });
      return;
    }
    if (hjy_password.length < 6) {
      hjy_res.status(400).json({ code: 1, msg: '密码长度至少 6 位', data: {} });
      return;
    }
    if (hjy_email && !HJY_EMAIL_RE.test(hjy_email)) {
      hjy_res.status(400).json({ code: 1, msg: '邮箱格式不正确', data: {} });
      return;
    }
    const hjy_exist = await hjy_userModel.hjy_findUserByUsername(hjy_username);
    if (hjy_exist) {
      hjy_res.status(400).json({ code: 1, msg: '用户名已存在', data: {} });
      return;
    }
    const hjy_created = await hjy_userModel.hjy_createUser(hjy_username, hjy_password, hjy_email);
    console.log('hjy_user：注册成功', { username: hjy_username });
    hjy_res.json({ code: 0, msg: '注册成功', data: { hjy_id: hjy_created.hjy_id, hjy_username } });
  } catch (hjy_error) {
    console.error('hjy_user：注册失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '注册失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_login(hjy_req, hjy_res) {
  try {
    const hjy_username = String(hjy_req.body.hjy_username || '').trim();
    const hjy_password = String(hjy_req.body.hjy_password || '');
    if (!hjy_username || !hjy_password) {
      hjy_res.status(400).json({ code: 1, msg: '请输入用户名和密码', data: {} });
      return;
    }
    const hjy_user = await hjy_userModel.hjy_findUserByUsername(hjy_username);
    if (!hjy_user || !hjy_verifyPassword(hjy_password, hjy_user.hjy_password)) {
      hjy_res.status(401).json({ code: 401, msg: '用户名或密码错误', data: {} });
      return;
    }
    const hjy_token = hjy_createToken(hjy_user);
    console.log('hjy_user：登录成功', { username: hjy_username });
    hjy_res.json({
      code: 0,
      msg: '登录成功',
      data: {
        hjy_token,
        hjy_user: { hjy_id: hjy_user.hjy_id, hjy_username: hjy_user.hjy_username, hjy_email: hjy_user.hjy_email }
      }
    });
  } catch (hjy_error) {
    console.error('hjy_user：登录失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '登录失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_info(hjy_req, hjy_res) {
  try {
    const hjy_user = await hjy_userModel.hjy_findUserById(hjy_req.hjy_user.hjy_user_id);
    if (!hjy_user) {
      hjy_res.status(404).json({ code: 1, msg: '用户不存在', data: {} });
      return;
    }
    hjy_res.json({ code: 0, msg: '获取用户信息成功', data: hjy_user });
  } catch (hjy_error) {
    console.error('hjy_user：获取信息失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取用户信息失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_addBehavior(hjy_req, hjy_res) {
  try {
    const hjy_movieId = Number(hjy_req.body.hjy_movieId);
    const hjy_actionType = String(hjy_req.body.hjy_actionType || '');
    const hjy_valid = ['want', 'collect', 'watched'];
    if (!hjy_movieId || !hjy_valid.includes(hjy_actionType)) {
      hjy_res.status(400).json({ code: 1, msg: '参数错误', data: {} });
      return;
    }
    await hjy_behaviorModel.hjy_addBehavior(hjy_req.hjy_user.hjy_user_id, hjy_movieId, hjy_actionType);
    console.log('hjy_user：行为记录成功', { movieId: hjy_movieId, action: hjy_actionType });
    hjy_res.json({ code: 0, msg: '操作成功', data: {} });
  } catch (hjy_error) {
    console.error('hjy_user：行为记录失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '操作失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_listBehavior(hjy_req, hjy_res) {
  try {
    const hjy_data = await hjy_behaviorModel.hjy_listUserBehaviors(hjy_req.hjy_user.hjy_user_id);
    hjy_res.json({ code: 0, msg: '获取我的行为成功', data: hjy_data });
  } catch (hjy_error) {
    console.error('hjy_user：获取行为失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '获取行为失败：' + hjy_error.message, data: {} });
  }
}

async function hjy_removeBehavior(hjy_req, hjy_res) {
  try {
    const hjy_movieId = Number(hjy_req.query.hjy_movieId);
    const hjy_actionType = String(hjy_req.query.hjy_actionType || '');
    const hjy_valid = ['want', 'collect', 'watched'];
    if (!hjy_movieId || !hjy_valid.includes(hjy_actionType)) {
      hjy_res.status(400).json({ code: 1, msg: '参数错误', data: {} });
      return;
    }
    await hjy_behaviorModel.hjy_removeBehavior(hjy_req.hjy_user.hjy_user_id, hjy_movieId, hjy_actionType);
    hjy_res.json({ code: 0, msg: '已取消', data: {} });
  } catch (hjy_error) {
    console.error('hjy_user：取消行为失败', hjy_error.message);
    hjy_res.status(500).json({ code: 1, msg: '操作失败：' + hjy_error.message, data: {} });
  }
}

module.exports = { hjy_register, hjy_login, hjy_info, hjy_addBehavior, hjy_removeBehavior, hjy_listBehavior };
