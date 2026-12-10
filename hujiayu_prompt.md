<!--
姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
-->

# 提示词记录

> 每次向 AI 发出开发指令后，在文件末尾追加记录，禁止覆盖已有内容。

## 记录 1

- 时间：2026-11-30
- 提示词全文：

```
在当前项目根目录创建 AGENTS.md，写入以下规则。

## 项目结构与技术栈
- 前端：frontend/ 目录
  - 原生 HTML、CSS、JavaScript，禁止使用任何第三方库、框架、CDN 链接（supabase和eecharts可以用）
  - 目录结构：frontend/ 下建 css/、js/、fonts/、images/ 子目录；
    fonts/ 存放 iconfont 图标文件（如果有）
- 后端：backend/ 目录，Node.js + Express，RESTful+MVC 风格，
  所有接口以 /api/ 为前缀，端口固定为 9621，
  并以 express.static 托管 frontend/ 目录
  后端支持所有跨域访问。
- 后端依赖安装：优先 cnpm i 包名；失败或超时则使用 npm i 包名
- 数据库： MySQL （用户名root、密码：123456）
- 数据库凭据写入 backend/.env（变量名：DB_USER、DB_PASSWORD、
  DB_HOST、DB_NAME），不得出现在代码或 AGENTS.md 中；
  .env 同时加入 .gitignore
- 根据后端的要求自行建立和修改数据库表，每张表建立后，插入至少 8 条有真实业务意义的测试数据

## 命名与注释
- CSS 类名、JS 变量名、JS 函数名、数据库表名（及字段相关命名）
  一律以 hjy_ 开头
- 每个文件头部包含注释块：
  姓名：胡家瑜 | 学号：24001010621 |
  时间：yyyy-mm-dd | 大模型：{本次使用的大模型名称}

## 记录文件（一律追加写入，禁止覆盖已有内容）
- hujiayu_prompt.md（项目根目录）：每次向 AI 发出开发指令后，
  追加记录：时间 | 提示词全文 | 大模型名称
- backend/hjy_interface.md：每次创建或修改接口后，追加：
  接口路径 | HTTP 方法 | 请求参数（含示例）|
  响应格式（含 JSON 示例）| 修改时间
- backend/hjy_database.md：每次建表、改表或插入数据后，
  按执行顺序追加对应 SQL 语句（含测试数据的 INSERT），
  要求仅凭此文件即可在新机器上完整重建数据库
- 统一 JSON 响应格式：{ "code": 0, "msg": "提示信息", "data": {...} }，
  code=0 表示成功，非 0 表示失败
## 前端约定
- 服务器返回的数据和错误信息输出到浏览器控制台（console.log /
  console.error）；
- 新建 HTML 页面后，在 frontend/index.html 中追加超链接入口；
  文件名包含 detail 的页面除外
```

- 大模型名称：Tencent Hunyuan Hy

## 记录 2

- 时间：2026-11-30
- 提示词全文：

```
请初始化本项目：
1、git init + .gitignore（排除 node_modules、.env）+ 首次提交
2、按 AGENTS.md 规则创建前后端目录骨架、安装依赖、
3、创建前端首页 index.html，包括姓名胡家瑜、学号24001010621、项目名称、项目类别（自选、模仿），所有完成的 html 页面链接。有 canvas 背景动画。主体是页面链接导航。页面美观。
4、创建 readme.md，在根目录下，包括学号、姓名。
```

- 大模型名称：Tencent Hunyuan Hy

## 记录 3

- 时间：2026-11-30
- 提示词全文：

```
创建运行项目的 bat 文件，在根目录下，运行后跳转到前端首页，注意字符集。
```

- 大模型名称：Tencent Hunyuan Hy

## 记录 4

- 时间：2026-11-30
- 提示词全文：

```
创建 database.html 页面，输入用户名，密码，链接数据库，数据库使用 mysql，成功和错误都有提示，默认用户名 root，密码123456。
```

- 大模型名称：Tencent Hunyuan Hy

## 记录 5

- 时间：2026-12-07
- 提示词全文：

```
https://movie.douban.com/review/best/新增影评页面，要求完全仿照我给的链接和图片，完全相同 @image:C:\Users\20756\AppData\Local\Temp\image.b64cbc0c1a.png
```

- 大模型名称：DeepSeek-V4.1-Flash

## 记录 6

- 时间：2026-12-07
- 提示词全文：

```
@image:C:\Users\20756\AppData\Local\Temp\image.94a290c568.png  改成我图片上这样，去除豆瓣最受欢迎的影评以上的部分，增加评价数量https://movie.douban.com/review/best/模仿第一页的所有评价
```

- 大模型名称：DeepSeek-V4.1-Flash

## 记录 7

- 时间：2026-12-07
- 提示词全文：

```
加入http://localhost:9621/index.html页面啊
```

- 大模型名称：DeepSeek-V4.1-Flash

## 记录 5

- 时间：2026-12-07
- 提示词全文：

```
请完成项目规划（Spec）：项目名称为"豆瓣电影网站的模仿与制作"，PC 端；管理端首页地址加在"我的"页面中。要求覆盖 8 个前台页面、5 张数据表、登录注册与鉴权、后台四实体 CRUD + ECharts 仪表盘、AI 影评助手（LLM）与混合推荐算法。
```

- 大模型名称：DeepSeek-V4-Pro

## 记录 6

- 时间：2026-12-07
- 提示词全文：

```
建立数据库 hjy_db，创建 hjy_category、hjy_movie、hjy_user、hjy_comment、hjy_behavior 五张表（字段均以 hjy_ 开头），并插入每表至少 8 条有真实业务意义的测试数据（豆瓣风格电影）。SQL 追加写入 backend/hjy_database.md。
```

- 大模型名称：DeepSeek-V4-Pro

## 记录 7

- 时间：2026-12-07
- 提示词全文：

```
在 backend/.env 中补充 LLM 配置（LLM_API_KEY、LLM_BASE_URL、LLM_MODEL、HJY_TOKEN_SECRET），密钥不写入代码；同步更新 .env.example。
```

- 大模型名称：DeepSeek-V4-Pro

## 记录 8

- 时间：2026-12-07
- 提示词全文：

```
实现电影前台接口：GET /api/movie/list（分页+分类筛选）、/api/movie/detail?id=、/api/movie/search?kw=、/api/movie/top250、/api/movie/hot、/api/category/list、/api/comment/list，统一 {code,msg,data} 响应，并追加接口文档。
```

- 大模型名称：DeepSeek-V4-Pro

## 记录 9

- 时间：2026-12-07
- 提示词全文：

```
实现用户认证：POST /api/user/register（用户名唯一校验+scrypt 密码加密）、/api/user/login（返回 token）、GET /api/user/info、POST/GET /api/user/behavior，并实现鉴权中间件（未登录返回 401）。
```

- 大模型名称：DeepSeek-V4-Pro

## 记录 10

- 时间：2026-12-07
- 提示词全文：

```
实现后台接口 /api/admin/**（统计 overview + 电影/分类/用户/评论四实体 CRUD+搜索+分页），全部经过鉴权中间件，并追加接口文档。
```

- 大模型名称：DeepSeek-V4-Pro

## 记录 11

- 时间：2026-12-07
- 提示词全文：

```
将 frontend/index.html 由导航页改造为豆瓣电影首页：顶部导航、轮播图、正在热映、为你推荐、豆瓣高分列表、页脚，保留全站导航入口。
```

- 大模型名称：DeepSeek-V4-Pro

## 记录 12

- 时间：2026-12-07
- 提示词全文：

```
新建前台页面 list.html（分类/排序/分页）、detail.html（URL 传参、演职员、短评、相关推荐、AI 助手）、login.html 与 register.html（表单校验+canvas 图形验证码）、profile.html（用户信息+我的收藏/想看/看过+管理端入口）、search.html（搜索+历史记录）、top250.html（排行榜）。
```

- 大模型名称：DeepSeek-V4-Pro

## 记录 13

- 时间：2026-12-07
- 提示词全文：

```
新建后台页面 admin.html：左侧菜单 + 仪表盘（ECharts 图表，数据来自统计接口）+ 电影/分类/用户/评论四实体管理（列表/搜索/分页/新增/编辑/删除），未登录跳转登录页；管理端入口链接放在 profile.html。
```

- 大模型名称：DeepSeek-V4-Pro

## 记录 14

- 时间：2026-12-07
- 提示词全文：

```
实现 AI 影评助手：后端代理调用 DeepSeek-V4-Flash，新增 POST /api/ai/summary（推荐语生成）与 POST /api/ai/chat（电影上下文问答），密钥仅存于 .env；详情页接入 AI 推荐语与问答交互。
```

- 大模型名称：DeepSeek-V4-Pro

## 记录 15

- 时间：2026-12-07
- 提示词全文：

```
实现混合推荐算法 GET /api/movie/recommend：内容召回（同分类 0.6）+ 协同召回（相似用户 0.4）+ 冷启动热门兜底，接入首页"为你推荐"。
```

- 大模型名称：DeepSeek-V4-Pro

## 记录 16

- 时间：2026-12-07
- 提示词全文：

```
本地化 ECharts 与 iconfont，生成本地海报占位图；逐项对照实验指导书 20 个评分项自查联调，修复问题并规范 Git 提交。
```

- 大模型名称：DeepSeek-V4-Pro

- 时间：2026-12-10
- 提示词全文：

```
下载豆瓣官方电影海报并本地化使用；首页顶部轮播改用电影图片（去掉黑屏）；电影详情页「想看/收藏/看过」三键支持点击添加、再点取消，添加态图标加深；提交推送 GitHub 并接入 GitHub Pages 首页跳转。
```

- 大模型名称：DeepSeek-V4-Pro
