const InvoiceMaster = require("../models/invoiceMaster");
const InvoiceDetail = require("../models/invoiceDetail");

const createInvoice = async (req, res) => {
  const { CustomerName, invoiceListData } = req.body;
  console.log("req.body", req.body);

  try {
    const lastInvoice = await InvoiceMaster.findOne().sort({ Invoice_No: -1 });
    const Invoice_No = lastInvoice ? lastInvoice.Invoice_No + 1 : 1;
    const TotalAmount = invoiceListData.reduce(
      (acc, item) => acc + item.TotalAmount,
      0,
    );

    const invoiceMaster = new InvoiceMaster({
      Invoice_No,
      CustomerName,
      TotalAmount,
    });

    const savedInvoiceMaster = await invoiceMaster.save();
    console.log("savedInvoiceMaster", savedInvoiceMaster);

    const formattedInvoiceDetails = invoiceListData.map((detail) => ({
      ...detail,
      Invoice_Id: savedInvoiceMaster._id,
      Product_Id: detail.Product_Id._id,
    }));

    // Inserting all InvoiceDetail entries into the database
    await InvoiceDetail.insertMany(formattedInvoiceDetails);

    res.status(200).json({ success: true, savedInvoiceMaster });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { createInvoice };
