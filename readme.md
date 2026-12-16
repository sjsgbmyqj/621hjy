<!--
姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
-->

# 豆瓣电影网站的模仿与制作

- 学号：24001010621
- 姓名：胡家瑜
- 项目名称：豆瓣电影网站的模仿与制作
- 项目类别：模仿（PC 端）

## 功能特性

- 前台 9 个页面：首页、电影列表、电影详情（URL 传参）、登录、注册、个人中心（含管理端入口）、搜索、豆瓣高分榜、影评页（高保真还原）
- 后台管理：仪表盘（ECharts）+ 电影/分类/用户/评论四实体增删改查、搜索、分页
- 登录注册：token 鉴权、密码加密（scrypt）、canvas 图形验证码
- 扩展技术：AI 影评助手（DeepSeek，推荐语生成 + 问答）、AI 智能搜索（自然语言 → 结构化筛选条件 → 参数化 SQL）、混合推荐算法（内容召回 + 协同召回 + 冷启动）

## 技术栈

- 前端：原生 HTML、CSS、JavaScript（无 CDN；ECharts 与 iconfont 已本地化）
- 后端：Node.js + Express（RESTful + MVC，接口前缀 `/api/`，端口 `9621`）
- 数据库：MySQL（`hjy_db`）

## 目录结构

```
frontend/   前端页面与静态资源（css/、js/、fonts/、images/）
backend/    后端应用（app、routes、controllers、models、config、middleware）
AGENTS.md   项目开发规则
```

## 运行方式

1. 在 `backend/` 下执行 `cnpm i`（失败时使用 `npm i`）。
2. 按 `backend/.env.example` 配置本地 `backend/.env`（该文件不会提交到仓库）。
3. 按 `backend/hjy_database.md` 中的 SQL 顺序建立数据库与测试数据。
4. 在 `backend/` 下执行 `npm start`，浏览器访问 `http://localhost:9621/`。

测试账号：`hujiayu` / `123456`（管理后台入口见「我的」页面）。

## 发布链接

- GitHub 仓库：https://github.com/sjsgbmyqj/621hjy （公开）
- GitHub Pages（静态前端入口）：https://sjsgbmyqj.github.io/621hjy/ （接口需本地启动后端服务）

更多命名、注释与记录规范见 `AGENTS.md`。
