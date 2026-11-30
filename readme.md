<!--
姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
-->

# 胡家瑜全栈项目实践

- 学号：24001010621
- 姓名：胡家瑜
- 项目名称：胡家瑜全栈项目实践
- 项目类别：自选

## 技术栈

- 前端：原生 HTML、CSS、JavaScript（不引入第三方库、框架或 CDN）
- 后端：Node.js + Express（RESTful + MVC，接口前缀 `/api/`，端口 `9621`）
- 数据库：MySQL

## 目录结构

```
frontend/   前端页面与静态资源（css/、js/、fonts/、images/）
backend/    后端应用（app、routes、controllers、models、config）
AGENTS.md   项目开发规则
```

## 运行方式

1. 在 `backend/` 下执行 `cnpm i`（失败时使用 `npm i`）。
2. 按 `backend/.env.example` 配置本地 `backend/.env`（该文件不会提交到仓库）。
3. 按 `backend/hjy_database.md` 中的 SQL 顺序建立数据库与测试数据。
4. 在 `backend/` 下执行 `npm start`，浏览器访问 `http://localhost:9621/`。

更多命名、注释与记录规范见 `AGENTS.md`。
