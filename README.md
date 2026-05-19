# Modern E-Commerce Platform

A full-stack e-commerce application built with Node.js/Express backend and React frontend.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MySQL (v5.7+)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Database setup:**
   - Ensure MySQL is running
   - Create database: `ecommerce`
   - Import schema (if available)

5. **Start the server:**
   ```bash
   npm start
   # Server runs on http://localhost:8000
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your API URL
   ```

4. **Start development server:**
   ```bash
   npm run dev
   # Application runs on http://localhost:5173
   ```

## 📁 Project Structure

```
ecommerce/
├── backend/
│   ├── config/          # Configuration files (database)
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions & middleware
│   ├── app.js           # Express app setup
│   ├── package.json     # Dependencies
│   └── .env.example     # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context & API client
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   ├── package.json     # Dependencies
│   └── .env.example     # Environment variables template
└── README.md            # This file
```

## 🔐 Security Features

- ✅ Credentials management via environment variables
- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Input validation & sanitization
- ✅ Rate limiting on sensitive endpoints
- ✅ CORS configuration
- ✅ SQL injection prevention with parameterized queries
- ✅ Secure cookie handling

## 📝 API Endpoints

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/user-by-token` - Get user info from token
- `GET /api/users/logout` - Logout user
- `GET /api/users` - Get all users (admin only)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (admin)
- `PATCH /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details
- `PATCH /api/orders/:id` - Update order status (admin)

## 🎨 Frontend Features

- Modern React 19 components
- Tailwind CSS styling
- Framer Motion animations
- Responsive design with Flowbite components
- React Router for navigation
- Centralized API error handling
- User authentication & context management

## 🛠️ Tech Stack

### Backend
- Express.js - Web framework
- MySQL2 - Database client
- JWT - Token authentication
- Bcrypt - Password hashing
- Morgan - Request logging
- Nodemailer - Email service
- Express Rate Limit - API rate limiting
- Express Validator - Input validation

### Frontend
- React 19
- Vite - Build tool
- Tailwind CSS - Styling
- Axios - HTTP client
- React Router - Navigation
- Framer Motion - Animations
- React Icons - Icon library

## 📊 Database Schema

The application expects the following tables:
- `users` - User accounts and profiles
- `products` - Product catalog
- `orders` - Customer orders
- `order_items` - Items in orders
- `categories` - Product categories

## 🔄 Authentication Flow

1. User registers/logs in
2. Backend generates JWT token
3. Token stored in localStorage (frontend) and cookies (backend)
4. Subsequent requests include token in Authorization header
5. Server verifies token on protected routes
6. Token automatically refreshed in request interceptor

## ⚙️ Environment Variables

### Backend (.env)
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ecommerce
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
PORT=8000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your-secret-key
CORS_ORIGINS=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=E-Commerce
VITE_APP_VERSION=1.0.0
```

## 🚀 Deployment

### Backend
- Use PM2 or similar process manager
- Set NODE_ENV=production
- Configure production database
- Use environment variables for sensitive data

### Frontend
- Build: `npm run build`
- Deploy dist folder to static hosting
- Configure API endpoint for production

## 📝 Improvements Made

✅ Security enhancements
✅ Error handling improvements
✅ Request logging with Morgan
✅ Rate limiting
✅ Input validation
✅ Modern async/await patterns
✅ Environment configuration
✅ API interceptors
✅ Better error messages
✅ Enhanced frontend state management

## 🐛 Common Issues

**Database connection failed:**
- Ensure MySQL is running
- Check credentials in .env
- Verify database exists

**CORS errors:**
- Check CORS_ORIGINS in backend .env
- Ensure frontend URL is whitelisted

**Token not working:**
- Clear localStorage and try login again
- Check JWT_SECRET matches frontend/backend

## 📞 Support

For issues or questions, please create an issue in the repository.

## 📄 License

ISC
