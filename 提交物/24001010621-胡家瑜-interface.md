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

### /api/database/defaults

- 接口路径：`/api/database/defaults`
- HTTP 方法：`GET`
- 请求参数：无（示例：`GET http://localhost:9621/api/database/defaults`）
- 响应格式：
```json
{ "code": 0, "msg": "获取默认配置成功", "data": { "hjy_dbUser": "root", "hjy_dbPassword": "123456" } }
```
- 修改时间：2026-11-30

### /api/database/connect

- 接口路径：`/api/database/connect`
- HTTP 方法：`POST`
- 请求参数：`hjy_dbUser`（用户名，必填）、`hjy_dbPassword`（密码，可为空）
  - 示例：`{"hjy_dbUser":"root","hjy_dbPassword":"123456"}`
- 响应格式：
```json
{ "code": 0, "msg": "数据库连接成功", "data": { "hjy_dbUser": "root", "hjy_version": "8.0.36" } }
```
失败示例：
```json
{ "code": 2, "msg": "数据库连接失败：Access denied for user 'root'@'localhost'", "data": {} }
```
- 修改时间：2026-11-30

### /api/movie/list

- 接口路径：`/api/movie/list`
- HTTP 方法：`GET`
- 请求参数：`page`（页码，默认1）、`size`（每页条数，默认12）、`categoryId`（分类ID，可选）、`sort`（rating/latest/hot，默认rating）
  - 示例：`GET /api/movie/list?page=1&size=10&categoryId=5&sort=latest`
- 响应格式：
```json
{ "code": 0, "msg": "获取电影列表成功", "data": { "hjy_total": 17, "hjy_list": [ { "hjy_id": 1, "hjy_title": "肖申克的救赎", "hjy_category_name": "剧情", "hjy_rating": "9.7" } ] } }
```
- 修改时间：2026-12-07

### /api/movie/detail

- 接口路径：`/api/movie/detail`
- HTTP 方法：`GET`
- 请求参数：`id`（电影ID，必填）
  - 示例：`GET /api/movie/detail?id=1`
- 响应格式：
```json
{ "code": 0, "msg": "获取电影详情成功", "data": { "hjy_id": 1, "hjy_title": "肖申克的救赎", "hjy_director": "弗兰克·德拉邦特", "hjy_rating": "9.7", "hjy_description": "..." } }
```
- 修改时间：2026-12-07

### /api/movie/search

- 接口路径：`/api/movie/search`
- HTTP 方法：`GET`
- 请求参数：`kw`（关键词，必填）、`page`、`size`
  - 示例：`GET /api/movie/search?kw=科幻&page=1&size=10`
- 响应格式：
```json
{ "code": 0, "msg": "搜索成功", "data": { "hjy_total": 3, "hjy_list": [ { "hjy_id": 8, "hjy_title": "流浪地球2" } ] } }
```
- 修改时间：2026-12-07

### /api/movie/top250

- 接口路径：`/api/movie/top250`
- HTTP 方法：`GET`
- 请求参数：无
  - 示例：`GET /api/movie/top250`
- 响应格式：
```json
{ "code": 0, "msg": "获取排行榜成功", "data": [ { "hjy_id": 1, "hjy_title": "肖申克的救赎", "hjy_rating": "9.7" } ] }
```
- 修改时间：2026-12-07

### /api/movie/hot

- 接口路径：`/api/movie/hot`
- HTTP 方法：`GET`
- 请求参数：无
  - 示例：`GET /api/movie/hot`
- 响应格式：
```json
{ "code": 0, "msg": "获取热映电影成功", "data": [ { "hjy_id": 1, "hjy_title": "肖申克的救赎", "hjy_is_hot": 1 } ] }
```
- 修改时间：2026-12-07

### /api/movie/recommend

- 接口路径：`/api/movie/recommend`
- HTTP 方法：`GET`
- 请求参数：`userId`（用户ID，可选，0为冷启动）、`size`（默认10）
  - 示例：`GET /api/movie/recommend?userId=1&size=10`
- 响应格式：
```json
{ "code": 0, "msg": "获取个性化推荐成功", "data": [ { "hjy_id": 11, "hjy_title": "疯狂动物城" } ] }
```
- 修改时间：2026-12-07

### /api/category/list

- 接口路径：`/api/category/list`
- HTTP 方法：`GET`
- 请求参数：无
  - 示例：`GET /api/category/list`
- 响应格式：
```json
{ "code": 0, "msg": "获取分类成功", "data": [ { "hjy_id": 1, "hjy_name": "剧情" } ] }
```
- 修改时间：2026-12-07

### /api/comment/list

- 接口路径：`/api/comment/list`
- HTTP 方法：`GET`
- 请求参数：`movieId`（电影ID，必填）
  - 示例：`GET /api/comment/list?movieId=1`
- 响应格式：
```json
{ "code": 0, "msg": "获取评论成功", "data": [ { "hjy_id": 1, "hjy_username": "zhangsan", "hjy_content": "...", "hjy_rating": 5 } ] }
```
- 修改时间：2026-12-07

### /api/comment/add

- 接口路径：`/api/comment/add`
- HTTP 方法：`POST`（需登录）
- 请求参数：`hjy_movieId`、`hjy_content`、`hjy_rating`
  - 示例：`{"hjy_movieId":1,"hjy_content":"经典之作","hjy_rating":5}`
- 响应格式：
```json
{ "code": 0, "msg": "评论发表成功", "data": {} }
```
- 修改时间：2026-12-07

### /api/user/register

- 接口路径：`/api/user/register`
- HTTP 方法：`POST`
- 请求参数：`hjy_username`（3-20位）、`hjy_password`（≥6位）、`hjy_email`（可选）
  - 示例：`{"hjy_username":"hujiayu","hjy_password":"123456","hjy_email":"a@b.com"}`
- 响应格式：
```json
{ "code": 0, "msg": "注册成功", "data": { "hjy_id": 9, "hjy_username": "hujiayu" } }
```
- 修改时间：2026-12-07

### /api/user/login

- 接口路径：`/api/user/login`
- HTTP 方法：`POST`
- 请求参数：`hjy_username`、`hjy_password`
  - 示例：`{"hjy_username":"hujiayu","hjy_password":"123456"}`
- 响应格式：
```json
{ "code": 0, "msg": "登录成功", "data": { "hjy_token": "eyJ...", "hjy_user": { "hjy_id": 1, "hjy_username": "hujiayu" } } }
```
- 修改时间：2026-12-07

### /api/user/info

- 接口路径：`/api/user/info`
- HTTP 方法：`GET`（需登录，Header `Authorization: Bearer <token>`）
- 请求参数：无
  - 示例：`GET /api/user/info`
- 响应格式：
```json
{ "code": 0, "msg": "获取用户信息成功", "data": { "hjy_id": 1, "hjy_username": "hujiayu", "hjy_email": "hujiayu@example.com" } }
```
- 修改时间：2026-12-07

### /api/user/behavior

- 接口路径：`/api/user/behavior`
- HTTP 方法：`POST`（记录行为，需登录）/ `GET`（查询我的行为，需登录）
- 请求参数（POST）：`hjy_movieId`、`hjy_actionType`（want/collect/watched）
  - 示例：`{"hjy_movieId":1,"hjy_actionType":"collect"}`
- 响应格式：
```json
{ "code": 0, "msg": "操作成功", "data": {} }
```
- 修改时间：2026-12-07

### /api/ai/summary

- 接口路径：`/api/ai/summary`
- HTTP 方法：`POST`
- 请求参数：`hjy_movieId`
  - 示例：`{"hjy_movieId":1}`
- 响应格式：
```json
{ "code": 0, "msg": "生成推荐语成功", "data": { "hjy_content": "这部影片讲述了……" } }
```
- 修改时间：2026-12-07

### /api/ai/chat

- 接口路径：`/api/ai/chat`
- HTTP 方法：`POST`
- 请求参数：`hjy_movieId`、`hjy_question`
  - 示例：`{"hjy_movieId":1,"hjy_question":"这部电影的导演是谁？"}`
- 响应格式：
```json
{ "code": 0, "msg": "回答成功", "data": { "hjy_content": "这部电影的导演是弗兰克·德拉邦特。" } }
```
- 修改时间：2026-12-07

### /api/admin/stat/overview

- 接口路径：`/api/admin/stat/overview`
- HTTP 方法：`GET`（需登录）
- 请求参数：无
- 响应格式：
```json
{ "code": 0, "msg": "获取统计数据成功", "data": { "hjy_total": { "movie": 17, "category": 10, "user": 8, "comment": 12 }, "hjy_categoryDist": [ { "name": "动画", "value": 4 } ], "hjy_weekNew": [ { "date": "12-01", "value": 1 } ] } }
```
- 修改时间：2026-12-07

### /api/admin/movie

- 接口路径：`/api/admin/movie`
- HTTP 方法：`GET`（列表，需登录）/ `POST`（新增，需登录）
- 请求参数（GET）：`page`、`size`、`kw`、`categoryId`；参数（POST）：`hjy_title`、`hjy_category_id` 等电影字段
  - 示例：`GET /api/admin/movie?page=1&size=8&kw=科幻`
- 响应格式：
```json
{ "code": 0, "msg": "获取电影列表成功", "data": { "total": 17, "list": [ { "hjy_id": 1, "hjy_title": "肖申克的救赎" } ] } }
```
- 修改时间：2026-12-07

### /api/admin/movie/:id

- 接口路径：`/api/admin/movie/:id`
- HTTP 方法：`PUT`（修改，需登录）/ `DELETE`（删除，需登录）
- 请求参数：`id`（路径参数）；PUT 请求体为电影字段
  - 示例：`PUT /api/admin/movie/1`、`DELETE /api/admin/movie/1`
- 响应格式：
```json
{ "code": 0, "msg": "修改电影成功", "data": {} }
```
- 修改时间：2026-12-07

### /api/admin/category

- 接口路径：`/api/admin/category`
- HTTP 方法：`GET`（列表）/ `POST`（新增）
- 请求参数（GET）：`page`、`size`、`kw`；参数（POST）：`hjy_name`
  - 示例：`POST /api/admin/category`，`{"hjy_name":"纪录片"}`
- 响应格式：
```json
{ "code": 0, "msg": "新增分类成功", "data": {} }
```
- 修改时间：2026-12-07

### /api/admin/category/:id

- 接口路径：`/api/admin/category/:id`
- HTTP 方法：`PUT`（修改）/ `DELETE`（删除）
- 请求参数：`id`（路径参数）、`hjy_name`（PUT 请求体）
- 响应格式：
```json
{ "code": 0, "msg": "修改分类成功", "data": {} }
```
- 修改时间：2026-12-07

### /api/admin/user

- 接口路径：`/api/admin/user`
- HTTP 方法：`GET`（列表）
- 请求参数：`page`、`size`、`kw`
- 响应格式：
```json
{ "code": 0, "msg": "获取用户列表成功", "data": { "total": 8, "list": [ { "hjy_id": 1, "hjy_username": "hujiayu" } ] } }
```
- 修改时间：2026-12-07

### /api/admin/user/:id

- 接口路径：`/api/admin/user/:id`
- HTTP 方法：`DELETE`（删除）
- 请求参数：`id`（路径参数）
- 响应格式：
```json
{ "code": 0, "msg": "删除用户成功", "data": {} }
```
- 修改时间：2026-12-07

### /api/admin/comment

- 接口路径：`/api/admin/comment`
- HTTP 方法：`GET`（列表）
- 请求参数：`page`、`size`、`kw`
- 响应格式：
```json
{ "code": 0, "msg": "获取评论列表成功", "data": { "total": 12, "list": [ { "hjy_id": 1, "hjy_content": "..." } ] } }
```
- 修改时间：2026-12-07

### /api/admin/comment/:id

- 接口路径：`/api/admin/comment/:id`
- HTTP 方法：`DELETE`（删除）
- 请求参数：`id`（路径参数）
- 响应格式：
```json
{ "code": 0, "msg": "删除评论成功", "data": {} }
```
- 修改时间：2026-12-07

### /api/user/behavior

- 接口路径：`/api/user/behavior`
- HTTP 方法：`DELETE`（取消想看/收藏/看过）
- 请求参数：`hjy_movieId`（电影 id，query）、`hjy_actionType`（行为类型 want/collect/watched，query）
- 请求示例：`DELETE /api/user/behavior?hjy_movieId=13&hjy_actionType=want`
- 响应格式：
```json
{ "code": 0, "msg": "已取消", "data": {} }
```
- 修改时间：2026-12-10

### /api/admin/user/:id

- 接口路径：`/api/admin/user/:id`
- HTTP 方法：`PUT`
- 请求头：`Authorization: Bearer <token>`（未登录返回 401）
- 请求参数：路径参数 `id`（用户ID）；Body：`hjy_username`（必填，3-20 位字母/数字/下划线）、`hjy_email`（可选，需符合邮箱格式）
  - 示例：`PUT /api/admin/user/2`，Body `{"hjy_username":"zhangsan","hjy_email":"zhangsan_new@example.com"}`
- 响应格式：
```json
{ "code": 0, "msg": "修改用户成功", "data": {} }
```
失败示例（用户名重复 / 格式不合法，HTTP 400）：
```json
{ "code": 1, "msg": "修改用户失败：用户名已存在", "data": {} }
```
- 修改时间：2026-12-14

### /api/admin/comment

- 接口路径：`/api/admin/comment`
- HTTP 方法：`POST`
- 请求头：`Authorization: Bearer <token>`（未登录返回 401）
- 请求参数：`hjy_movie_id`（必填，电影ID）、`hjy_user_id`（必填，用户ID）、`hjy_content`（必填，评论内容）、`hjy_rating`（1-5，默认 5）
  - 示例：`{"hjy_movie_id":17,"hjy_user_id":1,"hjy_content":"短评内容","hjy_rating":4}`
- 响应格式：
```json
{ "code": 0, "msg": "新增评论成功", "data": {} }
```
失败示例（内容为空，HTTP 400）：
```json
{ "code": 1, "msg": "评论内容不能为空", "data": {} }
```
- 修改时间：2026-12-14

### /api/admin/comment/:id

- 接口路径：`/api/admin/comment/:id`
- HTTP 方法：`PUT`
- 请求头：`Authorization: Bearer <token>`（未登录返回 401）
- 请求参数：路径参数 `id`（评论ID）；Body 同“新增评论”
  - 示例：`PUT /api/admin/comment/14`，Body `{"hjy_movie_id":17,"hjy_user_id":2,"hjy_content":"修改后的短评","hjy_rating":5}`
- 响应格式：
```json
{ "code": 0, "msg": "修改评论成功", "data": {} }
```
- 修改时间：2026-12-14

### /api/admin/stat/overview（修改）

- 接口路径：`/api/admin/stat/overview`
- HTTP 方法：`GET`
- 请求头：`Authorization: Bearer <token>`（未登录返回 401）
- 请求参数：无
- 修改说明：`hjy_weekNew` 由“仅返回有新增记录的日期”改为“固定返回近 7 天（含当天）日期骨架，无记录补 0”，避免前端折线图因空数组显示空白。
- 响应格式：
```json
{ "code": 0, "msg": "获取统计数据成功", "data": { "hjy_total": { "movie": 17, "category": 10, "user": 9, "comment": 13, "behavior": 23 }, "hjy_categoryDist": [ { "name": "剧情", "value": 3 } ], "hjy_weekNew": [ { "date": "12-08", "value": 0 }, { "date": "12-09", "value": 0 } ] } }
```
- 修改时间：2026-12-14

### /api/admin/user

- 接口路径：`/api/admin/user`
- HTTP 方法：`POST`
- 请求头：`Authorization: Bearer <token>`（未登录返回 401）
- 请求参数：`hjy_username`（必填，3-20 位字母/数字/下划线，唯一）、`hjy_password`（必填，至少 6 位，服务端 scrypt 加盐存储）、`hjy_email`（可选）
  - 示例：`{"hjy_username":"hjy_probe_user","hjy_password":"123456","hjy_email":"probe@example.com"}`
- 响应格式：
```json
{ "code": 0, "msg": "新增用户成功", "data": {} }
```
失败示例（用户名重复 / 密码过短，HTTP 400）：
```json
{ "code": 1, "msg": "新增用户失败：用户名已存在", "data": {} }
```
- 修改时间：2026-12-14

### /api/admin/user（列表排序调整）

- 接口路径：`/api/admin/user`
- HTTP 方法：`GET`
- 修改说明：列表由 `hjy_id ASC` 调整为 `hjy_id DESC`，新增用户出现在第一页，便于后台核对新增结果；其余参数（`page`、`size`、`kw`）与响应结构不变。
- 修改时间：2026-12-14

### /favicon.ico

- 接口路径：`/favicon.ico`
- HTTP 方法：`GET`
- 请求参数：无
- 响应格式：`204 No Content`（空响应体）
- 说明：浏览器默认请求站点图标，后端统一返回 204，避免控制台出现无意义的 404 报错。
- 修改时间：2026-12-14

### /api/ai/search

- 接口路径：`/api/ai/search`
- HTTP 方法：`POST`
- 请求参数：`hjy_query`（自然语言描述，必填，≤60 字）
  - 示例：`{"hjy_query":"2019年以后的国产科幻电影，评分8分以上"}`
- 处理流程：调用大模型把自然语言解析为结构化条件 → 白名单校验（分类 id/名称、评分 0-10、年份 1900-2100、排序枚举）→ 参数化 SQL 查询。
- 响应格式：
```json
{
  "code": 0,
  "msg": "解析成功",
  "data": {
    "hjy_query": "2019年以后的国产科幻电影，评分8分以上",
    "hjy_condition": {
      "hjy_kw": "",
      "hjy_categoryIds": [5],
      "hjy_categoryNames": ["科幻"],
      "hjy_minRating": 8,
      "hjy_yearFrom": 2019,
      "hjy_yearTo": null,
      "hjy_region": "中国大陆",
      "hjy_sort": "rating"
    },
    "hjy_total": 1,
    "hjy_list": [{ "hjy_id": 8, "hjy_title": "流浪地球2", "hjy_rating": "8.3" }],
    "hjy_fallback": false
  }
}
```
降级示例（大模型不可用时按关键词搜索）：
```json
{ "code": 0, "msg": "AI 暂不可用，已按关键词搜索", "data": { "hjy_query": "诺兰", "hjy_total": 2, "hjy_list": [], "hjy_fallback": true } }
```
失败示例（未填描述，HTTP 400）：
```json
{ "code": 1, "msg": "请输入你想看的电影描述", "data": {} }
```
- 修改时间：2026-12-14

### /api/movie/search（检索字段扩充）

- 接口路径：`/api/movie/search`
- HTTP 方法：`GET`
- 修改说明：关键词匹配范围由「标题 / 导演 / 演员」扩充为「标题 / 原名 / 导演 / 演员 / 简介 / 分类名」，使“科幻”“动画”等类型词也能命中；请求参数（`kw`、`page`、`size`）与响应结构不变。
  - 示例：`GET /api/movie/search?kw=科幻&page=1&size=10` → 命中 3 部（星际穿越 / 盗梦空间 / 流浪地球2）
- 修改时间：2026-12-14
