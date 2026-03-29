const mongoose = require("mongoose");

const invoiceMasterSchema = new mongoose.Schema({
  Invoice_Id: {
    type: mongoose.Schema.Types.ObjectId,
  },
  Invoice_No: { type: Number, required: true },
  Invoice_Date: { type: Date, default: Date.now },
  CustomerName: { type: String, required: false },
  TotalAmount: { type: Number, required: true },
});

module.exports = mongoose.model("InvoiceMaster", invoiceMasterSchema);
