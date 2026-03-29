const ProductMaster = require("../models/productMaster");

const seedProducts = async () => {
  try {
    const count = await ProductMaster.countDocuments();

    if (count === 0) {
      const productMasterData = [
        { Product_Name: "Pen", Rate: 10, Unit: "pcs" },
        { Product_Name: "Notebook", Rate: 50, Unit: "pcs" },
        { Product_Name: "Pencil", Rate: 5, Unit: "pcs" },
        { Product_Name: "Eraser", Rate: 3, Unit: "pcs" },
      ];

      await ProductMaster.insertMany(productMasterData);

      console.log("ProductMasters seed inserted successfully");
    } else {
      console.log("ProductMasters already exist, skipping seed");
    }
  } catch (error) {
    console.error("❌ Seed error:", error.message);
  }
};

module.exports = {
  seedProducts
}
