import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";

const ProductsList = (props) => {
  const {
    Product_Id,
    products,
    label,
    width,
    name,
    handleChange,
    helperText,
    error,
  } = props;

  return (
    <FormControl className={label ? "dropdown" : ""}>
      {label && <FormLabel className="label">Product</FormLabel>}
      <div style={{ width: "100%" }}>
        <Select
          sx={{
            border: "3px solid #385d89 !important",
            borderRadius: "5px !important",
            backgroundColor: "#4f81bc",
            width: "100%",
            maxWidth: width ? width : "300px",
            ".MuiOutlinedInput-input": {
              padding: "5px !important",
              color: "white",
            },
            ".MuiOutlinedInput-notchedOutline": {
              border: "none !important",
            },
          }}
          renderValue={() => (Product_Id ? Product_Id.Product_Name : "")}
          IconComponent={() => {
            return <ArrowDownwardIcon className="svg-icon" />;
          }}
          value={Product_Id}
          name={name}
          onChange={(e) => handleChange(e)}
        >
          {products.map((Product_Id) => {
            return (
              <MenuItem key={Product_Id._id} value={Product_Id}>
                {Product_Id?.Product_Name}
              </MenuItem>
            );
          })}
        </Select>
        <FormHelperText error={error}>{helperText}</FormHelperText>
      </div>
    </FormControl>
  );
};

export default ProductsList;
