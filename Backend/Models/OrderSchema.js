import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customerName: String,
  address: String,
  phone: String,
  items: Array, 
  totalAmount: Number,
  orderDate: { type: Date, default: Date.now }
},{ timestamps: true });

const Order = model("Order", orderSchema);

export default Order;