import express from "express";
import {db} from "../config/db.js"
import {verifyAdmin} from "../utils/adminAuth.js"

const router = express.Router();

router.post("/add", async (req, res) => {
    const { user_id, product_id, quantity, total_amount, delivery_expectation_day } = req.body;
    
    const query = `
        INSERT INTO orders (user_id, product_id, quantity, total_amount, delivery_expectation_day, order_day, status)
        VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, 'pending')
    `;
    
    try {
        const [result] = await db.query(query, [user_id, product_id, quantity, total_amount, delivery_expectation_day]);
        
        if (result.affectedRows > 0) {
            return res.json({ success: true, message: 'Order placed successfully' });
        } else {
            return res.json({ success: false, message: 'Failed to place order' });
        }
    } catch (error) {
        console.error("Error inserting order:", error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
});


router.patch("/update-status", async (req, res) => {
    const { order_id, status } = req.body;
    
    const query = `
        UPDATE orders
        SET status = ?
        WHERE order_id = ?
    `;
    
    try {
        const [result] = await db.query(query, [status, order_id]);
        
        if (result.affectedRows > 0) {
            return res.json({ success: true, message: 'Order status updated successfully' });
        } else {
            return res.json({ success: false, message: 'Failed to update order status' });
        }
    } catch (error) {
        console.error("Error updating order status:", error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

router.get("/all", async (req, res) => {
    const query = `SELECT * FROM orders`;

    try {
        const [orders] = await db.query(query);
        if (orders.length > 0) {
            return res.json({ success: true, orders });
        } else {
            return res.json({ success: false, message: 'No orders found' });
        }
    } catch (error) {
        console.error("Error fetching orders:", error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

router.get("/revenue", async (req,res) => {
    const query = "select sum(total_amount) as revenue from orders";

    try {
        const [revenue] = await db.query(query);
        if(revenue.length > 0){
            return res.json({success: true, revenue})
        }else {
            return res.json({ success: false, message: 'revenue is ?' });
        }
    } catch (error) {
        console.error("Error fetching order:", error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
})

router.get("/:id", async (req, res) => {
    const orderId = req.params.id;

    const query = `SELECT * FROM orders WHERE order_id = ?`;

    try {
        const [order] = await db.query(query, [orderId]);
        if (order.length > 0) {
            return res.json({ success: true, order: order[0] });
        } else {
            return res.json({ success: false, message: 'Order not found' });
        }
    } catch (error) {
        console.error("Error fetching order:", error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
});


router.get("/user/:userId", async (req, res) => {
    const userId = req.params.userId;

    const query = `SELECT * FROM orders WHERE user_id = ?`;

    try {
        const [orders] = await db.query(query, [userId]);
        if (orders.length > 0) {
            return res.json({ success: true, orders });
        } else {
            return res.json({ success: false, message: 'No orders found for this user' });
        }
    } catch (error) {
        console.error("Error fetching orders for user:", error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

export default router;