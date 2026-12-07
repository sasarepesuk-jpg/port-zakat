@echo off
chcp 65001 >nul
where node >nul 2>nul || (echo Установите Node.js с https://nodejs.org и запустите файл снова & pause & exit /b)
call npm install
call npm run dist
echo.
echo Готово. Установщик и portable .exe лежат в папке dist
pause
