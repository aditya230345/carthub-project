import Product from "../../Models/ProductSchema.js";

const deleteProduct = async (req,res) =>{
    try {
    const { params: { id } } = req;

    const product = await Product.deleteOne({ _id: id }); 
    console.log(product);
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
}

export default deleteProduct;