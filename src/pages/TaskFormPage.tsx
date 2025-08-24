import { useParams, useNavigate } from "react-router-dom";
import {
  Button,
  Container,
  TextField,
  Typography,
  MenuItem,
  Stack,
  Card,
  CircularProgress,
} from "@mui/material";
import { useState, useEffect } from "react";
import api from "../api/axios";

type TaskFormPageProps = {
  mode: "create" | "edit";
};

const TaskFormPage = ({ mode }: TaskFormPageProps) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Low");
  const [loading, setLoading] = useState(mode === "edit");

  useEffect(() => {
    const fetchTask = async () => {
      if (mode === "edit" && id) {
        try {
          setLoading(true);
          const res = await api.get(`/tasks/${id}`);
          const task = res.data.data;
          setTitle(task.title);
          setDescription(task.description);
          setDueDate(task.dueDate.split("T")[0]);
          setPriority(task.priority);
        } catch (err) {
          console.error("Failed to fetch task", err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchTask();
  }, [mode, id]);

  const handleSubmit = async () => {
    try {
      if (mode === "create") {
        await api.post("/tasks", {
          title,
          description,
          dueDate,
          priority,
        });
      } else {
        await api.put(`/tasks/${id}`, {
          title,
          description,
          dueDate,
          priority,
        });
      }
      navigate("/");
    } catch (err) {
      console.error("Failed to save task", err);
    }
  };

  if (loading) {
    return (
      <Stack alignItems="center" justifyContent="center" minHeight="80vh">
        <CircularProgress />
      </Stack>
    );
  }

  return (
    <Container sx={{ height: "80vh" }}>
      <Stack alignItems={"center"} justifyContent={"center"} height={"100%"}>
        <Card elevation={1} sx={{ p: 3, borderRadius: "12px", width: "70%" }}>
          <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
            {mode === "create" ? "Create New Task" : "Edit Task"}
          </Typography>

          <Stack spacing={2}>
            <TextField
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
            />
            <TextField
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
              multiline
              rows={3}
            />
            <Stack direction="row" spacing={2}>
              <TextField
                label="Due Date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
              />
              <TextField
                label="Priority"
                select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                fullWidth
              >
                <MenuItem value="Low">Low</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="High">High</MenuItem>
              </TextField>
            </Stack>

            <Stack direction="row" spacing={2} justifyContent="flex-end">
              <Button variant="outlined" onClick={() => navigate("/")}>
                Cancel
              </Button>
              <Button variant="contained" onClick={handleSubmit}>
                {mode === "create" ? "Create Task" : "Update Task"}
              </Button>
            </Stack>
          </Stack>
        </Card>
      </Stack>
    </Container>
  );
};

export default TaskFormPage;
