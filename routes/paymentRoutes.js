import express from "express"
import { razorpayPayment, verifyRazorpay } from "../controllers/paymentController.js"

const router = express.Router()

// Create Razorpay Order
router.post("/razorpay", razorpayPayment)

// Verify Payment
router.post("/verify", verifyRazorpay)

export default router