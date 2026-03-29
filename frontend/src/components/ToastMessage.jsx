import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

const ToastMessage = (props) => {
  const { open, message, severity } = props.toaster;
  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={() => props.setToaster({ ...props.toaster, open: false })}
    >
      <Alert severity={severity} variant="filled" sx={{ width: "100%" }}>
        {message}
      </Alert>
    </Snackbar>
  );
};

export default ToastMessage;
