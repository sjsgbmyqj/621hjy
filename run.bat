@echo off
chcp 65001 >nul
rem 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
title 胡家瑜全栈项目启动器
cd /d "%~dp0backend"

if not exist "node_modules" (
  echo 首次运行，正在安装后端依赖...
  call cnpm i
  if errorlevel 1 call npm i
)

netstat -ano | findstr ":9621" >nul
if errorlevel 1 (
  echo 正在启动后端服务（端口 9621）...
  start "hjy-backend" cmd /c "node hjy_app.js"
  timeout /t 2 /nobreak >nul
) else (
  echo 后端服务已在运行，无需重复启动。
)

echo 正在打开前端首页：http://localhost:9621/
start "" "http://localhost:9621/"
exit /b 0
