@echo off
chcp 65001 >nul
echo ========================================
echo   科研图像色盲友好性检测系统
echo   反馈功能后端 - 启动脚本
echo ========================================
echo.

cd /d "%~dp0"

echo [1/2] 检查依赖...
if not exist "node_modules" (
    echo 未检测到依赖包，正在安装...
    call npm install
    if errorlevel 1 (
        echo.
        echo [错误] 依赖安装失败！
        echo 请确保已安装 Node.js: https://nodejs.org/
        pause
        exit /b 1
    )
) else (
    echo 依赖已安装 ✓
)

echo.
echo [2/2] 启动服务器...
echo.
node server.js

pause
