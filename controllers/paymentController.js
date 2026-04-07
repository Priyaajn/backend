import Razorpay from "razorpay"
import crypto from "crypto"

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
})

// 🟢 Create Order
export const razorpayPayment = async (req, res) => {
    try {
        const { amount } = req.body

        const options = {
    key: import.meta.env.VITE_RAZORPAY_KEY, // ✅ FIX
    amount: order.amount,
    currency: "INR",
    name: "Prescripto",
    description: "Appointment Payment",
    order_id: order.id,
    handler: function (response) {
        console.log(response)
    }
}

        const order = await razorpay.orders.create(options)

        res.json({
            success: true,
            order
        })

    } catch (error) {
        console.log(error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

// 🟢 Verify Payment
export const verifyRazorpay = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body

        const body = razorpay_order_id + "|" + razorpay_payment_id

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest("hex")

        if (expectedSignature === razorpay_signature) {
            res.json({ success: true, message: "Payment Verified" })
        } else {
            res.json({ success: false, message: "Payment Failed" })
        }

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}