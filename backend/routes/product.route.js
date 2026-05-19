import express from "express";
import {db} from "../config/db.js";
import {verifyAdmin} from "../utils/adminAuth.js"

const router = express.Router();

// Get all products with pagination and filtering
router.get("/", async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 100;
        const category = req.query.category;
        const search = req.query.search;

        const offset = (page - 1) * limit;
        let query = "SELECT * FROM products WHERE 1=1";
        const params = [];

        if (category) {
            query += " AND category = ?";
            params.push(category);
        }

        if (search) {
            query += " AND (product_name LIKE ? OR des LIKE ?)";
            params.push(`%${search}%`, `%${search}%`);
        }

        // Get total count
        const countQuery = `SELECT COUNT(*) as total FROM products WHERE 1=1${category ? " AND category = ?" : ""}${search ? " AND (product_name LIKE ? OR des LIKE ?)" : ""}`;
        const [countResult] = await db.query(countQuery, params);
        const total = countResult[0].total;

        // Get paginated results
        query += " LIMIT ? OFFSET ?";
        const [result] = await db.query(query, [...params, limit, offset]);

        res.json({
            status: "Success",
            data: result,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error("Get products error:", error);
        res.status(500).json({ error: "Failed to fetch products", details: error.message });
    }
})

// Get single product by ID
router.get("/:id", async (req, res) => {
    try {
        const productId = req.params.id;
        const q = `SELECT * FROM products WHERE product_id = ?`;
        const [result] = await db.query(q, [productId]);

        if (result.length === 0) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json({ status: "Success", data: result[0] });
    } catch (error) {
        console.error("Get product error:", error);
        res.status(500).json({ error: "Failed to fetch product", details: error.message });
    }
})

// Add new product (Admin only)
router.post("/add", verifyAdmin, async (req, res) => {
    try {
        const { product_name, des, price, image_url, category, rating_count, rating } = req.body;
        
        // Validate required fields
        if (!product_name || !price || !category) {
            return res.status(400).json({ error: "Missing required fields: product_name, price, category" });
        }

        // Validate price
        if (isNaN(price) || parseFloat(price) < 0) {
            return res.status(400).json({ error: "Price must be a positive number" });
        }

        const q = `
            INSERT INTO products (product_name, des, price, image_url, category, rating_count, rating) 
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        const [result] = await db.query(q, [
            product_name, 
            des || null, 
            parseFloat(price), 
            image_url || null, 
            category, 
            rating_count || 0, 
            rating || 0
        ]);

        res.status(201).json({ 
            status: "Success",
            message: "Product added successfully", 
            productId: result.insertId 
        });
    } catch (error) {
        console.error("Add product error:", error);
        res.status(500).json({ error: "Failed to add product", details: error.message });
    }
})

// Update product (Admin only)
router.patch("/:id", verifyAdmin, async (req, res) => {
    try {
        const productId = req.params.id;
        const { product_name, des, price, image_url, category, rating_count, rating } = req.body;

        const q = `
            UPDATE products 
            SET product_name = COALESCE(?, product_name),
                des = COALESCE(?, des),
                price = COALESCE(?, price),
                image_url = COALESCE(?, image_url),
                category = COALESCE(?, category),
                rating_count = COALESCE(?, rating_count),
                rating = COALESCE(?, rating)
            WHERE product_id = ?
        `;

        const [result] = await db.query(q, [
            product_name || null,
            des || null,
            price || null,
            image_url || null,
            category || null,
            rating_count || null,
            rating || null,
            productId
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json({ status: "Success", message: "Product updated successfully" });
    } catch (error) {
        console.error("Update product error:", error);
        res.status(500).json({ error: "Failed to update product", details: error.message });
    }
})

// Delete product (Admin only)
router.delete("/:id", verifyAdmin, async (req, res) => {
    try {
        const productId = req.params.id;
        const q = `DELETE FROM products WHERE product_id = ?`;

        const [result] = await db.query(q, [productId]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json({ status: "Success", message: "Product deleted successfully" });
    } catch (error) {
        console.error("Delete product error:", error);
        res.status(500).json({ error: "Failed to delete product", details: error.message });
    }
})

export default router;