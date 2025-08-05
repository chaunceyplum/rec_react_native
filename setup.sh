#!/bin/bash

echo "🚀 Setting up Hudson Recreational Center App..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js is installed"

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
npm install

# Create server directory and setup backend
echo "🔧 Setting up backend server..."
mkdir -p server
cd server

# Copy server files
cp ../server.js .
cp ../server-package.json package.json

# Install server dependencies
npm install

echo "✅ Backend setup complete"

# Go back to root
cd ..

echo ""
echo "🎉 Setup complete!"
echo ""
echo "To start the app:"
echo "1. Start the backend server: cd server && npm start"
echo "2. In a new terminal, start the frontend: npm start"
echo ""
echo "The app will be available at:"
echo "- Frontend: http://localhost:8081 (Expo DevTools)"
echo "- Backend: http://localhost:3000"
echo ""
echo "Happy coding! 🏀🎾🏊‍♂️" 