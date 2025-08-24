import { Container, Stack, Typography, Button, Divider } from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = async () => {
    await api.put("/auth/logout");
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Container maxWidth="lg">
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        py={3}
      >
        <Typography variant="h1" fontWeight="bold">
          Taskify
        </Typography>

        {user && (
          <Stack direction="row" alignItems="center" spacing={2}>
            <Typography variant="body1" color="text.secondary">
              Hello, {user.fullname?.split(" ")[0] || "User"}!
            </Typography>
            <Button
              variant="contained"
              color="error"
              onClick={handleLogout}
              sx={{ borderRadius: 5, px: 3 }}
            >
              Log Out
            </Button>
          </Stack>
        )}
      </Stack>
      <Divider />
    </Container>
  );
};

export default Navbar;
