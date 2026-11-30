<!--
姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
-->

# 数据库记录

> 每次建表、改表或插入数据后，按执行顺序在文件末尾追加对应 SQL 语句（含测试数据的 INSERT），禁止覆盖已有内容。仅凭本文件即可在新机器上完整重建数据库。

## 追加格式

```sql
-- 修改时间：yyyy-mm-dd
CREATE DATABASE IF NOT EXISTS hjy_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hjy_db;
CREATE TABLE hjy_xxx (...);
INSERT INTO hjy_xxx (...) VALUES (...), (...);
```

## 执行记录

暂无建表记录。项目初始化阶段尚未创建业务表，后续建表时按执行顺序追加完整 SQL。
