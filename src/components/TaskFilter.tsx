import {
  Card,
  FormControl,
  MenuItem,
  Select,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";

import { useState } from "react";

type FilterProps = {
  onFilterChange: (filters: { status: string; priority: string }) => void;
};

const TaskFilter = ({ onFilterChange }: FilterProps) => {
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");

  const handleStatusChange = (event: SelectChangeEvent) => {
    const newStatus = event.target.value;
    setStatus(newStatus);
    onFilterChange({ status: newStatus, priority });
  };

  const handlePriorityChange = (event: SelectChangeEvent) => {
    const newPriority = event.target.value;
    setPriority(newPriority);
    onFilterChange({ status, priority: newPriority });
  };

  return (
    <Card
      sx={{
        width: "100%",
        display: "flex",
        gap: 3,
        p: 2,
        borderRadius: 3,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        mb: 3,
      }}
    >
      <FormControl fullWidth>
        <Typography variant="body1" mb={1}>
          Filter by Priority
        </Typography>

        <Select
          value={status}
          onChange={handleStatusChange}
          sx={{
            borderRadius: 2,
            height: 45,
            fontSize: "16px",
          }}
          MenuProps={{
            PaperProps: {
              sx: {
                borderRadius: 2,
                "& .MuiMenuItem-root": {
                  fontSize: "16px !important",
                  py: 0.5,
                  minHeight: "32px",
                },
              },
            },
          }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
          <MenuItem value="Pending">Pending</MenuItem>
        </Select>
      </FormControl>

      <FormControl fullWidth>
        <Typography variant="body1" mb={1}>
          Filter by Priority
        </Typography>
        <Select
          value={priority}
          onChange={handlePriorityChange}
          sx={{
            borderRadius: 2,
            height: 45,
            fontSize: "16px",
          }}
          MenuProps={{
            PaperProps: {
              sx: {
                borderRadius: 2,
                "& .MuiMenuItem-root": {
                  fontSize: "16px !important",
                  py: 0.5,
                  minHeight: "32px",
                },
              },
            },
          }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="High">High</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="Low">Low</MenuItem>
        </Select>
      </FormControl>
    </Card>
  );
};

export default TaskFilter;
