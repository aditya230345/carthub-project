import Product from "../../Models/ProductSchema.js";

 const updatePatchProduct = async (req, res) => {
  try {
    const { params: { id } } = req;
    const product = await Product.findOneAndUpdate({ _id: id }, {
      $set: req.body
    }, { new: true, runValidators: true });

    console.log(Product);
    return res.status(200).json({
      status: 200,
      data: `${id} updated successfully!!`
    });

  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: 'opps something went wrong!!'
    })
  }
}
 export default updatePatchProduct;