import React from "react";
import { Button, Container, Stack, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";
import TaskList from "../components/TaskList";
import TaskFilter from "../components/TaskFilter";
const HomePage = () => {
  return (
    <Container maxWidth="lg" sx={{ my: 5 }}>
      <Stack alignItems={"center"}>
        <Typography variant="h1">Taskify</Typography>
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
            sx={{ background: "#2563eb", fontWeight: 600 }}
          >
            Add New Task
          </Button>
        </Stack>
        <TaskFilter onFilterChange={(filters) => console.log(filters)} />
        <TaskList />
      </Stack>
    </Container>
  );
};

export default HomePage;
