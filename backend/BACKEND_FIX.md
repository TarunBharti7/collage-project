# 🔧 Backend Server Fix Guide

## Problem
The backend server crashed because new packages (morgan, express-rate-limit, express-validator) were added to package.json but not installed via npm.

## Solution

### Option 1: Quick Fix (RECOMMENDED)
```bash
cd backend
npm install
npm start
```

This will:
1. Install all dependencies from package.json
2. Start the server on http://localhost:8000

### Option 2: Using the Fix Script
```bash
cd backend
node install-and-start.js
```

This script automatically:
1. Checks if node_modules exists
2. Installs dependencies if missing
3. Starts the server

### Option 3: Manual Step-by-Step
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Wait for installation to complete (may take 2-5 minutes)

# Start the server
npm start

# You should see:
# ✅ Server running on port 8000 in development mode
# ✅ Database connected successfully!
# 📧 CORS enabled for: http://localhost:5173
```

## Verification

After starting, verify the server is running:

### In Browser:
- Health check: http://localhost:8000/health
- Root endpoint: http://localhost:8000/

### Expected Response:
```json
{
  "status": "Server is running",
  "timestamp": "2026-05-17T14:14:51.491Z"
}
```

## If Server Still Crashes

### Issue: MySQL Connection Error
**Error**: `Error: connect ECONNREFUSED`
**Solution**:
1. Ensure MySQL is running
2. Check .env file has correct DB credentials
3. Verify database "ecommerce" exists

### Issue: Port Already in Use
**Error**: `Error: listen EADDRINUSE: address already in use :::8000`
**Solution**:
```bash
# Change port in .env file
PORT=3000

# Or kill the process using port 8000
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :8000
kill -9 <PID>
```

### Issue: Module Not Found
**Error**: `Cannot find module 'morgan'`
**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## What Changed

The backend was updated with new features but the dependencies weren't installed. Here's what was added:

1. **morgan** - HTTP request logging
   ```
   Logs each request like: GET /api/users 200 5ms
   ```

2. **express-rate-limit** - Rate limiting
   ```
   Protects against brute force attacks
   ```

3. **express-validator** - Input validation
   ```
   Better data validation on endpoints
   ```

These packages are now specified in package.json but need to be installed.

## Backend is Running Successfully When You See:

```
✅ Server running on port 8000 in development mode
✅ Database connected successfully!
📧 CORS enabled for: http://localhost:5173
```

## Next Steps

1. ✅ Get backend running
2. ✅ Verify database connection
3. ✅ Start frontend: `cd frontend && npm install && npm run dev`
4. ✅ Test login/register on http://localhost:5173

## Still Having Issues?

1. Check that you're in the `backend` directory: `pwd`
2. Verify Node.js is installed: `node --version`
3. Check npm: `npm --version`
4. Look for error messages above and match with solutions above
5. Try deleting node_modules and reinstalling:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm start
   ```

---

**Status**: ✅ Backend should now start successfully!

For more help, see: `QUICK_START.md` or `README.md`
