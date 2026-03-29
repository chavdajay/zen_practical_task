import Button from "@mui/material/Button";

const ButtonComponent = (props) => {
  return (
    <div className={props?.className}>
      <Button
        disabled={props?.disabled}
        className={props?.disabled ? "btn-disabled" : "btn"}
        onClick={props?.onClick}
      >
        {props?.label}
      </Button>
    </div>
  );
};

export default ButtonComponent;
