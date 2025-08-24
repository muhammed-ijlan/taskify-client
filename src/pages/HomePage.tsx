import { Button, Container, Stack, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";
import TaskList from "../components/TaskList";
import TaskFilter from "../components/TaskFilter";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const HomePage = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ status: "All", priority: "All" });

  return (
    <Container maxWidth="lg">
      <Stack alignItems={"center"}>
        <Stack
          my={5}
          width={"100%"}
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Typography variant="h2" color="rgb(55 65 81)">
            My Tasks
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            sx={{
              background: "#2563eb",
              fontWeight: 600,
              textTransform: "capitalize",
              borderRadius: "12px",
            }}
            onClick={() => navigate("/tasks/new")}
          >
            Add New Task
          </Button>
        </Stack>

        <TaskFilter onFilterChange={setFilters} />

        <TaskList filters={filters} />
      </Stack>
    </Container>
  );
};

export default HomePage;
