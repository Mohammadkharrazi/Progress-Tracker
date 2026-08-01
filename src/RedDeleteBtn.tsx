import { Button } from "@mui/material";
import type { FC } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RedDeleteBtn: FC<{ onClick: any }> = function ({ onClick }) {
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
};

export default RedDeleteBtn;
