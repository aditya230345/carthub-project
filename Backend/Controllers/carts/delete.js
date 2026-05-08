import Cart from "../../Models/CartSchema.js";

const deleteCartProduct = async(req, res) =>{
    try{
        const { params : {id} } = req;
         const cart = await Cart.deleteOne({ _id: id }); 
            console.log(cart);
            return res.status(200).json({
              status: 200,
              data: `${id} deleted successfully!!`
            });
        
          } catch (error) {
            return res.status(500).json({
              status: 500,
              message: 'opps something went wrong!!'
            })
     }
};
   

export default deleteCartProduct;
