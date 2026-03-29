import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import TextField from "@mui/material/TextField";

const TextFieldInput = (props) => {
  const {
    inputLabel,
    value,
    handleChange,
    type = "text",
    variant = "outlined",
    inputProps = undefined,
    disabled = false,
    width,
    name,
    error,
    helperText,
  } = props;

  return (
    <FormControl className={inputLabel ? "form-control" : ""}>
      {inputLabel && <FormLabel className="label">{inputLabel}</FormLabel>}
      <TextField
        sx={{
          ".MuiOutlinedInput-input": {
            padding: "5px !important",
            border: "3px solid #385d89 !important",
            borderRadius: "5px !important",
            backgroundColor: "#4f81bc",
            color: "white !important",
          },
          "&.MuiTextField-root": {
            width: "100%",
            maxWidth: width ? width : "300px",
          },

          "& .MuiInput-underline:before": {
            borderBottom: "1px solid #b1c7e1 !important",
            borderBottomColor: "#b1c7e1",
          },
          "& .MuiInput-underline:hover:before": {
            borderBottom: "1px solid #b1c7e1 !important",
            borderBottomColor: "#b1c7e1",
          },
          "& .MuiInput-underline:after": {
            borderBottom: "1px solid #b1c7e1 !important",
            borderBottomColor: "#b1c7e1",
          },
        }}
        disabled={disabled}
        inputProps={inputProps}
        type={type}
        value={value}
        name={name}
        variant={variant}
        error={error}
        helperText={helperText}
        onChange={(e) => handleChange(e)}
      />
    </FormControl>
  );
};

export default TextFieldInput;
