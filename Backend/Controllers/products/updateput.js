import Product from "../../Models/ProductSchema.js";

const updatePutProduct = async (req, res) => {
  try {
    const { params: { id } } = req;
    
    const product = await Product.findOneAndUpdate({ _id: id }, req.body, { new: true, overwrite: true, runValidators: true });
    console.log(product);
    return res.status(200).json({
      status: 200,
      data: `${id} updated successfully!! `
    });

  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: 'opps something went wrong!!'
    })
  }
}

export default updatePutProduct;