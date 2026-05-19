#!/bin/bash
# Quick start script for backend
# Run: bash start-backend.sh

echo "🚀 E-Commerce Backend - Quick Start"
echo "===================================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

echo "✅ Starting server on http://localhost:8000"
echo "Press Ctrl+C to stop"
echo ""
node app.js
