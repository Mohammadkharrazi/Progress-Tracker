import type { FC } from "react";

const style = {
  fontSize: "0.875rem",
  color: "rgb(233, 51, 51)",
  fontWeight: "400",
  marginTop: "0.25rem",
  marginBottom: "0",
  lineHeight: "1.25",
  padding: "0.25rem 0",
  border: "none",
  background: "transparent",
  transition: "color 0.2s ease",
  borderLeft: "2px solid #e57373",
  paddingLeft: "0.5rem",
  backgroundColor: "rgba(229, 115, 115, 0.05)",
  borderRadius: "0 0.25rem 0.25rem 0",
};

const ErrorComponent: FC<{ message: string }> = function ({ message }) {
  return (
    <div aria-live="polite" role="alert" style={style}>
      {message}
    </div>
  );
};

export default ErrorComponent;
