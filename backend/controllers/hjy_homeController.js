/**
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
 */
function hjy_getHealth(hjy_request, hjy_response) {
  hjy_response.json({
    code: 0,
    msg: '服务运行正常',
    data: { hjy_service: 'hjy-backend', hjy_port: 9621 }
  });
}

module.exports = { hjy_getHealth };
