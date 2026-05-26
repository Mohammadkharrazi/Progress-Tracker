import { Button } from "@mui/material";

function RedDeleteBtn({ onClick }) {
  return (
    <Button
      onClick={onClick}
      sx={{
        color: "#b87333",
        padding: "0",
        background: "none",
        minWidth: 0,
        margin: "0",
        borderRadius: "50%",
      }}
    >
      ✖
    </Button>
  );
}

export default RedDeleteBtn;
