// routes/addressRoutes.js
import express from "express";
import { 
  createAddress, 
  getAddresses, 
  getAddressById, 
  updateAddress, 
  deleteAddress 
} from "../controller/addressController.js";
import authMiddleware from "../middleware/authmiddle.js"; 

const router = express.Router();

router.use(authMiddleware); // Protect all routes

// CRUD routes
router.post("/", createAddress);      // Create new address
router.get("/", getAddresses);        // Get all addresses
router.get("/:id", getAddressById);   // Get single address by ID
router.put("/:id", updateAddress);    // Update address by ID
router.delete("/:id", deleteAddress); // Delete address by ID

export default router;
