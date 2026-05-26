import { Paper, Typography, Avatar } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";

function Welcome() {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        mb: 3,
        background: "linear-gradient(115deg, #e0f2da, #f3fcee)",
        color: "primary.contrastText",
        borderBottom: "3px solid #6fbf4c",
        borderRadius: "1.5rem",
        boxShadow: "none",
      }}
    >
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          color: "#1b4d1a",
          fontWeight: "700",
          fontSize: "calc(1.25rem + 0.5vw)",
        }}
      >
        Welcome to Progress Tracker 🌿
      </Typography>
      <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
        <Avatar
          sx={{
            bgcolor: "success.main",
            width: 20,
            height: 20,
          }}
        >
          <CheckIcon sx={{ fontSize: 14 }} />
        </Avatar>
        <Typography
          variant="h6"
          component="p"
          sx={{
            color: "#2c6e2a",
            fontWeight: "500",
            fontSize: "calc(1rem + 0.1vw)",
            lineHeight: "1.2",
          }}
        >
          Track progress · break tasks into steps · watch your forest thrive
        </Typography>
      </div>
    </Paper>
  );
}

export default Welcome;
