import Cart from "../../Models/CartSchema.js"
import Product from "../../Models/ProductSchema.js";

const getCartProducts = async(req, res) =>{
    try{
        const cart = (await Cart.find({})).map((cart) => cart.productId);
       

        const products = (await Product.find({ _id: { $in: cart} }));
       

        res.json({
            status: true,
            data: products.reverse()
        });
    } catch(error) {
        res.status(500).json ({message: error.message});
    }
};

export default getCartProducts;