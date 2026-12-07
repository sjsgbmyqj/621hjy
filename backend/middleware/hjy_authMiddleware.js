/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4-Pro
 */
const { hjy_verifyToken } = require('../config/hjy_auth');

function hjy_requireAuth(hjy_request, hjy_response, hjy_next) {
  const hjy_header = hjy_request.headers.authorization || '';
  const hjy_token = hjy_header.startsWith('Bearer ') ? hjy_header.slice(7) : '';
  const hjy_payload = hjy_verifyToken(hjy_token);
  if (!hjy_payload) {
    hjy_response.status(401).json({ code: 401, msg: '未登录或登录已过期', data: null });
    return;
  }
  hjy_request.hjy_user = hjy_payload;
  hjy_next();
}

module.exports = { hjy_requireAuth };
