import { useState, useEffect } from "react";
import axios from "axios";
import Container from "@mui/material/Container";
import TextFieldInput from "../components/TextFieldInput";
import ButtonComponent from "../components/ButtonComponent";
import InvoiceTable from "./InvoiceTable";
import ToastMessage from "../components/ToastMessage";
import ProductsList from "../components/ProductsList";
import { calculateNetAmount, calculateTotalAmount } from "../utils/helpers";

const InvoiceAddForm = () => {
  const [products, setProducts] = useState([]);
  const [invoiceListData, setInvoiceListData] = useState([]);
  const [invoiceFormData, setInvoiceFormData] = useState({
    CustomerName: "",
    Product_Id: {},
    Rate: 0,
    Unit: "",
    Qty: 0,
    Disc_Percentage: 0,
    NetAmount: 0,
    TotalAmount: 0,
  });

  const [toaster, setToaster] = useState({
    open: false,
    severity: "success",
    message: "",
  });

  const fetchProductsData = async () => {
    try {
      const productsResponse = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/products`,
      );
      setProducts(productsResponse.data);
    } catch (error) {
      console.error("error in fetching data", error);
    }
  };

  const [helperText, setHelperText] = useState({
    CustomerName: "",
    Product_Id: "",
    Qty: "",
    Disc_Percentage: "",
  });

  useEffect(() => {
    const selectedProduct = products.find(
      (p) => p._id === invoiceFormData.Product_Id._id,
    );
    if (selectedProduct) {
      setInvoiceFormData({
        ...invoiceFormData,
        Rate: selectedProduct.Rate,
        Unit: selectedProduct.Unit,
      });
    }
  }, [invoiceFormData.Product_Id, products]);

  useEffect(() => {
    const NetAmount = calculateNetAmount(
      invoiceFormData.Rate,
      invoiceFormData.Disc_Percentage,
    );
    setInvoiceFormData({
      ...invoiceFormData,
      NetAmount,
    });
  }, [invoiceFormData.Rate, invoiceFormData.Disc_Percentage]);

  useEffect(() => {
    const TotalAmount = calculateTotalAmount(
      invoiceFormData.NetAmount,
      invoiceFormData.Qty,
    );
    setInvoiceFormData({
      ...invoiceFormData,
      TotalAmount,
    });
  }, [invoiceFormData.NetAmount, invoiceFormData.Qty]);

  const handleValidateFormField = () => {
    let error = false;
    const newHelperText = { ...helperText };

    if (!invoiceFormData.CustomerName) {
      newHelperText.CustomerName = "Customer Name required";
      error = true;
    } else {
      newHelperText.CustomerName = "";
    }

    if (!invoiceFormData.Qty || invoiceFormData.Qty <= 0) {
      newHelperText.Qty = "Quantity required";
      error = true;
    } else {
      newHelperText.Qty = "";
    }

    if (
      invoiceFormData.Disc_Percentage === null ||
      invoiceFormData.Disc_Percentage < 0 ||
      invoiceFormData.Disc_Percentage > 100
    ) {
      newHelperText.Disc_Percentage = "Discount Percentage required";
      error = true;
    } else {
      newHelperText.Disc_Percentage = "";
    }

    if (!Object.keys(invoiceFormData.Product_Id).length) {
      newHelperText.Product_Id = "Please select product";
      error = true;
    } else {
      newHelperText.Product_Id = "";
    }

    setHelperText(newHelperText);
    return error;
  };

  const handleAddItem = () => {
    if (handleValidateFormField()) {
      return;
    }
    const newItem = {
      Product_Id: invoiceFormData.Product_Id,
      Rate: invoiceFormData.Rate,
      Unit: invoiceFormData.Unit,
      Qty: Number(invoiceFormData.Qty),
      Disc_Percentage: Number(invoiceFormData.Disc_Percentage),
      NetAmount: invoiceFormData.NetAmount,
      TotalAmount: invoiceFormData.TotalAmount,
    };

    setInvoiceListData([...invoiceListData, newItem]);
    setInvoiceFormData({
      ...invoiceFormData,
      Product_Id: {},
      Rate: 0,
      Unit: "",
      Qty: 0,
      Disc_Percentage: 0,
      NetAmount: 0,
      TotalAmount: 0,
    });
  };

  const handleRemoveItem = (index) => {
    const newItems = invoiceListData.filter((item, i) => i !== index);
    setInvoiceListData(newItems);
  };

  const handleSubmit = () => {
    const formattedData = invoiceListData.map((item) => ({
      ...item,
      Product_Id: item.Product_Id._id,
    }));

    axios
      .post(`${import.meta.env.VITE_API_BASE_URL}/invoices`, {
        CustomerName: invoiceFormData.CustomerName,
        invoiceListData: formattedData,
      })
      .then((response) => {
        if (response.data.success) {
          setInvoiceFormData({ ...invoiceFormData, CustomerName: "" });
          setToaster({
            ...toaster,
            severity: "success",
            open: true,
            message: "Invoice submitted successfully",
          });
        }
      })
      .catch((error) => {
        setToaster({
          ...toaster,
          severity: "error",
          open: true,
          message: error.message,
        });
      });
    setInvoiceListData([]);
  };

  const handleChangeFormData = (e) => {
    setHelperText({ ...helperText, [e.target.name]: "" });
    setInvoiceFormData({ ...invoiceFormData, [e.target.name]: e.target.value });
  };

  const handleChangeInvoiceFormData = (e, index) => {
    const item = [...invoiceListData];

    item[index][e.target.name] = e.target.value;

    switch (e.target.name) {
      case "Product_Id":
        const { Rate, Unit } = e.target.value;
        item[index]["Rate"] = Rate;
        item[index]["Unit"] = Unit;
        item[index]["NetAmount"] =
          Rate - (Rate * Number(item[index]["Disc_Percentage"])) / 100;
        item[index]["TotalAmount"] =
          item[index]["NetAmount"] * Number(item[index]["Qty"]);
        break;
      case "Qty":
        item[index]["TotalAmount"] =
          item[index]["NetAmount"] * Number(e.target.value);
        break;
      case "Disc_Percentage":
        item[index]["NetAmount"] =
          item[index]["Rate"] -
          (item[index]["Rate"] * Number(e.target.value)) / 100;
        item[index]["TotalAmount"] =
          item[index]["NetAmount"] * Number(item[index]["Qty"]);
        break;
    }
    setInvoiceListData(item);
  };

  useEffect(() => {
    fetchProductsData();
  }, []);

  return (
    <Container
      sx={{
        padding: "10px 100px",
      }}
    >
      <h1>Invoice Form</h1>

      <TextFieldInput
        inputLabel="Customer Name"
        name="CustomerName"
        value={invoiceFormData.CustomerName}
        handleChange={handleChangeFormData}
        disabled={invoiceListData.length > 0}
        error={helperText.CustomerName !== ""}
        helperText={helperText.CustomerName}
      />

      <ProductsList
        Product_Id={invoiceFormData.Product_Id}
        products={products}
        name="Product_Id"
        handleChange={handleChangeFormData}
        helperText={helperText.Product_Id}
        label
        error={helperText.Product_Id !== ""}
      />

      <TextFieldInput
        inputLabel="Rate"
        type="number"
        name="Rate"
        value={invoiceFormData.Rate}
        disabled
        variant="standard"
      />

      <TextFieldInput
        inputLabel="Unit"
        name="Unit"
        value={invoiceFormData.Unit}
        variant="standard"
        disabled
      />

      <TextFieldInput
        inputLabel="Qty"
        name="Qty"
        type="number"
        value={invoiceFormData.Qty}
        handleChange={handleChangeFormData}
        inputProps={{ min: 0 }}
        error={helperText.Qty}
        helperText={helperText.Qty}
      />

      <TextFieldInput
        inputLabel="Discount (%)"
        name="Disc_Percentage"
        type="number"
        value={invoiceFormData.Disc_Percentage}
        handleChange={handleChangeFormData}
        inputProps={{ min: 0, max: 100 }}
        error={helperText.Disc_Percentage}
        helperText={helperText.Disc_Percentage}
      />

      <TextFieldInput
        inputLabel="Net Amount"
        name="NetAmount"
        type="number"
        variant="standard"
        value={invoiceFormData.NetAmount}
        setValue={() => {}}
        disabled
      />

      <TextFieldInput
        inputLabel="Total Amount"
        name="TotalAmount"
        type="number"
        variant="standard"
        value={invoiceFormData.TotalAmount}
        setValue={() => {}}
        disabled
      />

      <ButtonComponent
        className="add-btn"
        onClick={handleAddItem}
        label="Add"
      />

      <InvoiceTable
        invoiceListData={invoiceListData}
        products={products}
        handleChangeInvoiceFormData={handleChangeInvoiceFormData}
        handleRemoveItem={handleRemoveItem}
      />

      <ButtonComponent
        className="submit-btn"
        onClick={handleSubmit}
        label="Submit"
        disabled={invoiceListData.length === 0}
      />
      <ToastMessage toaster={toaster} setToaster={setToaster} />
    </Container>
  );
};

export default InvoiceAddForm;
