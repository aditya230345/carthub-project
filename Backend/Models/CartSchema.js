import mongoose, { model, Schema } from "mongoose";

const CartSchema = new Schema({
   productId: String
}, { timestamps: true});

const Cart = model ('Cart' , CartSchema);

export default Cart;