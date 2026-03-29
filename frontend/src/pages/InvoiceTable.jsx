import ProductsList from "../components/ProductsList";
import TextFieldInput from "../components/TextFieldInput";

const InvoiceDetail = ({
  invoiceListData,
  products,
  handleChangeInvoiceFormData,
  handleRemoveItem,
}) => {
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        border={1}
        width="100%"
        cellSpacing={0}
        cellPadding={10}
        style={{ minWidth: "800px" }}
      >
        <thead>
          <tr>
            <td>Product</td>
            <td>Rate</td>
            <td>Unit</td>
            <td>Qty</td>
            <td>Disc (%)</td>
            <td>Net Amount</td>
            <td>Total Amount</td>
            <td>Action</td>
          </tr>
        </thead>
        <tbody>
          {invoiceListData.map((item, index) => (
            <tr key={index}>
              <td>
                <ProductsList
                  Product_Id={item.Product_Id}
                  products={products}
                  handleChange={(e) => handleChangeInvoiceFormData(e, index)}
                  width="100%"
                  name="Product_Id"
                />
              </td>
              <td>
                <TextFieldInput
                  type="number"
                  value={item.Rate}
                  handleChange={() => {}}
                  disabled
                  variant="standard"
                  width="100%"
                />
              </td>
              <td>
                <TextFieldInput
                  value={item.Unit}
                  handleChange={() => {}}
                  variant="standard"
                  disabled
                  width="100%"
                />
              </td>
              <td>
                <TextFieldInput
                  type="number"
                  value={item.Qty}
                  handleChange={(e) => handleChangeInvoiceFormData(e, index)}
                  inputProps={{ min: 0 }}
                  width="100%"
                  name="Qty"
                />
              </td>
              <td>
                <TextFieldInput
                  type="number"
                  value={item.Disc_Percentage}
                  handleChange={(e) => handleChangeInvoiceFormData(e, index)}
                  inputProps={{ min: 0, max: 100 }}
                  width="100%"
                  name="Disc_Percentage"
                />
              </td>
              <td>
                <TextFieldInput
                  type="number"
                  variant="standard"
                  value={item.NetAmount}
                  handleChange={() => {}}
                  disabled
                  width="100%"
                />
              </td>
              <td>
                <TextFieldInput
                  type="number"
                  variant="standard"
                  value={item.TotalAmount}
                  handleChange={() => {}}
                  disabled
                  width="100%"
                />
              </td>
              <td
                className="table-action"
                onClick={() => handleRemoveItem(index)}
              >
                X REMOVE
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InvoiceDetail;
