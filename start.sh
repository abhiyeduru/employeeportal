#!/bin/bash

echo "🚀 Starting Mentneo Employee Portal..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing root dependencies..."
    npm install
fi

if [ ! -d "client/node_modules" ]; then
    echo "📦 Installing client dependencies..."
    cd client && npm install && cd ..
fi

# Check if .env exists
if [ ! -f "server/.env" ]; then
    echo "⚙️  Creating .env file..."
    cp server/.env.example server/.env
    echo "✅ .env file created. Please update with your credentials if needed."
fi

echo ""
echo "🌱 Seeding database with demo users..."
npm run seed

echo ""
echo "✅ Setup complete!"
echo ""
echo "🎯 Starting application..."
echo "   Backend: http://localhost:5000"
echo "   Frontend: http://localhost:3000"
echo ""
echo "📝 Login with:"
echo "   Email: admin@mentneo.com"
echo "   Password: password"
echo ""

npm run dev
