import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js"; // Fix the missing import









// Placing orders using COD Method
const placeOrder = async (req, res) => {

    try {
        // Extract order details from request body
        const { userId, items, amount, address } = req.body;

        // Prepare order data
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "COD", // Cash on Delivery
            payment: false,
            date: Date.now()
        };

        // Create new order document
        const newOrder = new orderModel(orderData);
        await newOrder.save();

        // Clear user's cart after placing order
        await userModel.findByIdAndUpdate(userId, { cartData: {} });

        // Send success response
        res.json({ success: true, message: "Order Placed" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}









// Placing orders using Stripe Method
const placeOrderStripe = async (req, res) => {
}

// Placing orders using Razorpay Method
const placeOrderRazorpay = async (req, res) => {
}

// All Orders data for Admin Panel
const allOrders = async (req, res) => {
     try {
        // Fetch all orders from the database
        const orders = await orderModel.find({});

        // Send success response with orders
        res.json({ success: true, orders });
    } catch (error) {
        // Log error for debugging
        console.error(error);

        // Send failure response with error message
        res.json({ success: false, message: error.message });
    }

}

// User Order Data For Frontend
const userOrders = async (req, res) => {
    try {
        const { userId } = req.body

        const orders = await orderModel.find({ userId })
        res.json({ success: true, orders })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }


}

// Update order status from Admin Panel 
const updateStatus = async (req, res) => {
}



export { placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, updateStatus }
