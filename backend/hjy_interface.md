<!--
姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
-->

# 接口记录

> 每次创建或修改接口后，在文件末尾追加一条记录，禁止覆盖已有内容。

## 追加格式

接口路径 | HTTP 方法 | 请求参数（含示例）| 响应格式（含 JSON 示例）| 修改时间

## 记录

### /api/health

- 接口路径：`/api/health`
- HTTP 方法：`GET`
- 请求参数：无（示例：`GET http://localhost:9621/api/health`）
- 响应格式：
```json
{ "code": 0, "msg": "服务运行正常", "data": { "hjy_service": "hjy-backend", "hjy_port": 9621 } }
```
- 修改时间：2026-11-30
