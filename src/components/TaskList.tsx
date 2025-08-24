import React from "react";
import { Stack } from "@mui/material";
import TaskCard from "./TaskCard";

const TaskList = () => {
  return (
    <Stack width={"100%"} gap={2}>
      <TaskCard
        title="Finish Project Report"
        description="Complete the final draft and review it."
        dueDate="2025-09-05"
        priority="High"
        completed={false}
        onToggleComplete={() => console.log("Toggle complete")}
        onEdit={() => console.log("Edit task")}
        onDelete={() => console.log("Delete task")}
      />
    </Stack>
  );
};

export default TaskList;
