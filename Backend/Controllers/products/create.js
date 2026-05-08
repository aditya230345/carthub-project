import Product from "../../Models/ProductSchema.js";




const createProduct = async (req, res) => {
  try {
    const { productname, catagory, brand, price, rating, colors, features, imageurl,  description } = req.body;

    const product = await Product.create({ productname, catagory, brand, price, rating, colors, features, imageurl, description });

    res.status(201).json({
      status: true,
      data: product
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default createProduct;