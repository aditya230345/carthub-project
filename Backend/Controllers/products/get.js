import Product from "../../Models/ProductSchema.js";

const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    res.json({
      status: true,
      data: products.reverse()
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default getProducts;