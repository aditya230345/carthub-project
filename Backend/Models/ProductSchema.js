import mongoose, { model, Schema } from "mongoose";

const ProductSchema = new Schema({
    productname: String,
    category: String,
    brand: String,
    price: Number,
    rating: Number,
    colors: String,
    features: String,
    imageurl: String,
    description: String    
}, { timestamps: true });

const Product = model('Product', ProductSchema);

export default Product;