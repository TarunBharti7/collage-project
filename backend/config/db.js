import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

export const db = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: "",
    database: process.env.DB_NAME || "ecommerce"
});

// Test the connection
try {
    const [result] = await db.query('SELECT 1');
    console.log('✅ Database connected successfully!');
} catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.error('Make sure MySQL is running and credentials in .env are correct');
}