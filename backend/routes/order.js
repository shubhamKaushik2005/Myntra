import express from 'express'
import { createOrder, getAllOrders, getUserOrders, deleteOrder, updateOrder } from '../controller/orderController.js';
import authMiddleware from "../middleware/authmiddle.js"; 

const router = express.Router();

router.use(authMiddleware); // Protect all routes
// Create order
router.post("/", createOrder);

// Get all orders (Admin)
router.get("/", getAllOrders);

// Get orders by userId
router.get("/find", getUserOrders);

// Update order
router.put("/:id", updateOrder);

// Delete order
router.delete("/:id", deleteOrder);

export default router;
