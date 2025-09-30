@echo off
echo Starting InCLA Website Local Server...
echo.
echo Choose your preferred method:
echo 1. Python (if installed)
echo 2. Node.js (if installed)
echo 3. PHP (if installed)
echo.
set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" (
    echo Starting Python server on http://localhost:8080
    python -m http.server 8080
) else if "%choice%"=="2" (
    echo Starting Node.js server...
    npx serve . -p 8080
) else if "%choice%"=="3" (
    echo Starting PHP server on http://localhost:8080
    php -S localhost:8080
) else (
    echo Invalid choice. Please run the script again.
    pause
)

pause