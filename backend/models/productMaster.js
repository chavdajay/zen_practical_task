const mongoose = require("mongoose");

const ProductMasterSchema = new mongoose.Schema({
  Product_Name: { type: String, required: true },
  Rate: { type: Number, required: true },
  Unit: { type: String, required: true },
});
module.exports = mongoose.model("ProductMaster", ProductMasterSchema);
