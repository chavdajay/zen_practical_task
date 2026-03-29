const ProductMaster = require("../models/productMaster");

// Fetch
const getAllProducts = async (req, res) => {
  try {
    const products = await ProductMaster.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create
const createProduct = async (req, res) => {
  const { Product_Name, Rate, Unit } = req.body;
  const productMaster = new ProductMaster({ Product_Name, Rate, Unit });
  try {
    const savedProductMaster = await productMaster.save();
    res.status(201).json(savedProductMaster);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getAllProducts,
  createProduct,
};
