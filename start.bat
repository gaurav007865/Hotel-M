@echo off
echo ========================================
echo    Hotel Management System
echo ========================================
echo.

echo Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found: 
node --version

echo.
echo Checking if MongoDB is running...
echo (Make sure MongoDB is started before continuing)
echo.

echo Installing dependencies...
npm install

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the application:
echo 1. Make sure MongoDB is running
echo 2. Run: npm run dev
echo 3. Open: http://localhost:3000
echo.
echo To seed sample data:
echo Run: npm run seed
echo.
pause
