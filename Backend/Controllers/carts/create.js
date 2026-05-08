import Cart from "../../Models/CartSchema.js";

const createCartProduct =async ( req, res) =>{
try{
        const  { productId}  = req.body;
        const cart = await Cart.create({ productId });

        res.status(201).json({
            status: true,
            data: cart
        });

} catch (error) {
    res.status(500).json({ message: error.message});
}  
    };

export default createCartProduct;