#!/usr/bin/env node

/**
 * Quick fix script - Install dependencies and start server
 * Run: node install-and-start.js
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔧 E-Commerce Backend - Setup & Start\n');

// Check if node_modules exists
const nodeModulesPath = path.join(__dirname, 'node_modules');
const hasNodeModules = fs.existsSync(nodeModulesPath);

if (!hasNodeModules) {
    console.log('📦 Installing dependencies...\n');
    try {
        execSync('npm install', { 
            stdio: 'inherit',
            cwd: __dirname 
        });
        console.log('\n✅ Dependencies installed successfully!\n');
    } catch (error) {
        console.error('\n❌ Failed to install dependencies');
        console.error('Please run: npm install\n');
        process.exit(1);
    }
} else {
    console.log('✅ Dependencies already installed\n');
}

console.log('🚀 Starting backend server...\n');

// Start the app
try {
    execSync('node app.js', {
        stdio: 'inherit',
        cwd: __dirname
    });
} catch (error) {
    console.error('Server failed to start');
    process.exit(1);
}
