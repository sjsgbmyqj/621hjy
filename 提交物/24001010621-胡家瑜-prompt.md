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

## 记录 17

- 时间：2026-12-14
- 提示词全文：

```
按照你自己的总结把第2,3条完善
（第 2 条＝仪表盘“近 7 天新增电影”因接口返回空数组导致折线图空白；第 3 条＝后台用户/评论实体缺“新增/编辑”操作）
```

- 大模型名称：DeepSeek-V4.1-Flash
- 产出与修改：
  1. `backend/models/hjy_adminModel.js`：`hjy_statOverview` 增加近 7 天日期骨架，无新增记录的日期补 0 值，避免返回空数组；新增 `hjy_adminUpdateUser`、`hjy_adminAddComment`、`hjy_adminUpdateComment`。
  2. `backend/controllers/hjy_adminController.js`：新增 `hjy_updateUser`（用户名/邮箱正则校验、重名返回 400）、`hjy_addComment`、`hjy_updateComment`（电影/用户必选、内容非空校验）。
  3. `backend/routes/hjy_api.js`：新增 `PUT /api/admin/user/:id`、`POST /api/admin/comment`、`PUT /api/admin/comment/:id`，均位于 `/admin` 鉴权中间件之后。
  4. `frontend/admin.html`：评论管理工具栏新增「+ 新增评论」按钮。
  5. `frontend/js/hjy_admin.js`：用户、评论列表补「编辑」按钮与弹窗表单；评论表单电影/用户下拉缓存 `hjy_ensureOptions`；折线图补 0 值可视化（y 轴下限 5、数值标签），空数据不再显示为空白图。
  6. 修复 `hjy_openModal` 中 `submit` 监听器累加导致一次提交写入多条数据的缺陷（改为替换表单元素而非复用）。

## 记录 18

- 时间：2026-12-14
- 提示词全文：

```
请继续执行未完成的任务。
（承接上一条：用户实体仍缺“新增”，补齐后使后台用户/评论均为完整增删改查，并保证新增后列表可见）
```

- 大模型名称：DeepSeek-V4.1-Flash
- 产出与修改：
  1. `backend/models/hjy_adminModel.js`：新增 `hjy_adminAddUser`（用户名唯一性校验 + `hjy_hashPassword` 加密入库）；`hjy_adminListUsers` 排序改为 `hjy_id DESC`，使新增用户在列表首页即可见。
  2. `backend/controllers/hjy_adminController.js`：新增 `hjy_addUser`（用户名/密码/邮箱校验，重名返回 400）。
  3. `backend/routes/hjy_api.js`：新增 `POST /api/admin/user`（鉴权后可用）。
  4. `frontend/admin.html`：用户管理工具栏新增「+ 新增用户」按钮。
  5. `frontend/js/hjy_admin.js`：`hjy_openUserForm` 支持新增态（含初始密码输入），`hjy_saveUser` 按有无 id 走 POST/PUT。
  6. 实测：新增用户可正常登录（scrypt 校验通过）、重名与短密码均返回 400、未登录访问返回 401，测试数据已清理。

## 记录 19

- 时间：2026-12-14
- 提示词全文：

```
动画设计在哪了
1和2都弄，再弄一个明显的
（1＝启用未使用的 hjy_pulse，用于详情页“想看/收藏/看过”选中态呼吸光圈；2＝把粒子 canvas 放到首页做低透明度背景；3＝再做一处明显的动画）
```

- 大模型名称：DeepSeek-V4.1-Flash
- 产出与修改：
  1. `frontend/css/hjy_style.css`：`.hjy_actions .hjy_btn.hjy_active` 启用 `hjy_pulse`（2.2s ease-out infinite，绿色光圈呼吸）；重写 `@keyframes hjy_pulse` 使光圈常驻可见；新增 `#hjy_canvas` 全屏固定背景层（`z-index:0`、`pointer-events:none`、`opacity:.62`）与 `.hjy_nav/.hjy_footer/.hjy_container { position:relative; z-index:1 }`；新增滚动入场样式 `.hjy_reveal`（transition .55s cubic-bezier）与 `@keyframes hjy_pop`（卡片依次弹入，`animation-fill-mode: backwards` 避免覆盖 hover 的 transform）；补齐 `database.html` 缺失的 14 个类样式（`.hjy_page_form`、`.hjy_header`、`.hjy_panel`、`.hjy_button`、`.hjy_result` 等）。
  2. `frontend/js/hjy_common.js`：新增 `hjy_initReveal()`，用 `IntersectionObserver` 观察 `.hjy_section`（threshold .08、rootMargin -40px），配合 `MutationObserver` 处理接口异步渲染的列表，并加 1.5s 兜底强制显示，避免内容被 `opacity:0` 卡住。
  3. `frontend/js/hjy_main.js`：粒子动画配色统一为站点主色（豆瓣绿），浅色主题参数（56 个粒子、连线距离 150、透明度 .5/.85）。
  4. `frontend/index.html`：新增 `<canvas id="hjy_canvas">` 并引入 `js/hjy_main.js`（首页低透明度粒子线背景）。
  5. `frontend/database.html`：canvas 复用同一实现。
  6. `backend/hjy_app.js`：新增 `GET /favicon.ico` 返回 204，消除控制台 404 噪音。
  7. 实测（Edge + Playwright）：详情页收藏按钮 `animation: hjy_pulse 2.2s` 光圈扩散至 7.8px 可见；11 个页面入场元素全部显形（stillHidden=0）；卡片 hover `translateY(-6px)` 未被入场动画覆盖；控制台与网络均无报错。

## 记录 20

- 时间：2026-12-14
- 提示词全文：

```
有扩展功能和创新吗，没有的话添加，还有影评页面我需要在页面左上角增添一个返回主页功能
```

- 大模型名称：DeepSeek-V4.1-Flash
- 产出与修改：
  1. 盘点已有扩展/创新：混合推荐算法、AI 影评助手（推荐语 + 问答）、scrypt 密码加密、canvas 图形验证码、数据库连接自检页、滚动入场与粒子动画；在此基础上新增「AI 智能搜索」作为第 7 项扩展。
  2. `backend/models/hjy_movieModel.js`：新增 `hjy_smartSearch`，按大模型解析出的结构化条件（关键词/分类/最低评分/起止年份/地区/排序）拼装**参数化 SQL**；同时修复普通搜索只匹配「标题/导演/演员」的缺陷，扩展为标题、原名、导演、演员、简介、分类名（解决搜“科幻”“动画”等类型词返回 0 条的问题）。
  3. `backend/controllers/hjy_aiController.js`：新增 `hjy_smartSearch`（系统提示词注入分类白名单，要求模型只输出 JSON）；新增 `hjy_parseJsonBlock`（容错剥离 markdown 围栏）、`hjy_clampNumber`、`hjy_normalizeCondition`（分类只接受库中存在的 id/名称，评分、年份做区间约束，排序只接受 rating/latest/hot，防止模型输出被直接拼入 SQL）；`hjy_callLLM` 增加 30s 超时（AbortController），意图解析失败自动重试 1 次；模型不可用时降级为关键词搜索（返回 `hjy_fallback` 标记）。
  4. `backend/routes/hjy_api.js`：新增 `POST /api/ai/search`。
  5. `frontend/search.html` / `frontend/js/hjy_search.js` / `frontend/css/hjy_style.css`：搜索页新增「AI 智能搜索」面板，解析结果以标签形式展示（类型/评分/年份/地区/排序/命中数量），结果卡片复用统一渲染函数。
  6. `frontend/reviews.html` / `frontend/css/hjy_reviews.css`：影评页左上角新增固定「← 返回主页」按钮（白色胶囊 + 悬停高亮位移动画，不遮挡标题）。
  7. 实测：5 条自然语言用例解析全部正确（如“2019 年以后的国产科幻，8 分以上”→ 科幻 + ≥8 + ≥2019 + 中国大陆 → 流浪地球2；“诺兰导演的作品”→ 关键词检索命中 2 部）；空关键词返回 400；普通搜索“科幻”由 0 条变为 3 条；页面无控制台报错。
