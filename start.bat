@echo off
echo 🚀 Starting Mentneo Employee Portal...
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing root dependencies...
    call npm install
)

if not exist "client\node_modules" (
    echo 📦 Installing client dependencies...
    cd client
    call npm install
    cd ..
)

REM Check if .env exists
if not exist "server\.env" (
    echo ⚙️  Creating .env file...
    copy server\.env.example server\.env
    echo ✅ .env file created. Please update with your credentials if needed.
)

echo.
echo 🌱 Seeding database with demo users...
call npm run seed

echo.
echo ✅ Setup complete!
echo.
echo 🎯 Starting application...
echo    Backend: http://localhost:5000
echo    Frontend: http://localhost:3000
echo.
echo 📝 Login with:
echo    Email: admin@mentneo.com
echo    Password: password
echo.

call npm run dev
