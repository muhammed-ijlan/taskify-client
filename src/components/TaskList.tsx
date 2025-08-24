import { useEffect, useState } from "react";
import { Stack, Typography, CircularProgress } from "@mui/material";
import TaskCard from "./TaskCard";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { getSocket } from "../sockets/socket";

type Task = {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: "Low" | "Medium" | "High";
  status: "Pending" | "Completed";
};

type TaskListProps = {
  filters: { status: string; priority: string };
};

const TaskList = ({ filters }: TaskListProps) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const socket = getSocket();

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/tasks", {
        headers: { "Cache-Control": "no-cache" },
      });
      setTasks(res.data.data.records || []);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();

    socket.on("task:created", (newTask: Task) => {
      setTasks((prev) => [newTask, ...prev]);
    });

    socket.on("task:updated", (updatedTask: Task) => {
      setTasks((prev) =>
        prev.map((t) => (t._id === updatedTask._id ? updatedTask : t))
      );
    });

    socket.on("task:deleted", (taskId: string) => {
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
    });

    return () => {
      socket.off("task:created");
      socket.off("task:updated");
      socket.off("task:deleted");
    };
  }, [socket]);

  const handleToggleComplete = async (task: Task) => {
    try {
      const updatedStatus =
        task.status === "Completed" ? "Pending" : "Completed";

      await api.put(`/tasks/${task._id}`, {
        ...task,
        status: updatedStatus,
      });
    } catch (err) {
      console.error("Failed to toggle complete", err);
    }
  };

  const handleDelete = async (taskId: string) => {
    try {
      await api.delete(`/tasks/${taskId}`);
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchStatus =
      filters.status === "All" || task.status === filters.status;
    const matchPriority =
      filters.priority === "All" || task.priority === filters.priority;

    return matchStatus && matchPriority;
  });

  if (loading) {
    return (
      <Stack
        width="100%"
        alignItems="center"
        justifyContent="center"
        minHeight="60vh"
      >
        <CircularProgress />
      </Stack>
    );
  }

  if (!tasks.length) {
    return (
      <Typography
        textAlign="center"
        variant="h6"
        color="text.secondary"
        sx={{ mt: 5 }}
      >
        No tasks found. 🎉
      </Typography>
    );
  }

  return (
    <Stack width={"100%"} gap={2}>
      {filteredTasks.map((task) => (
        <TaskCard
          key={task._id}
          title={task.title}
          description={task.description}
          dueDate={task.dueDate}
          priority={task.priority}
          completed={task.status === "Completed"}
          onToggleComplete={() => handleToggleComplete(task)}
          onEdit={() => navigate("/tasks/" + task._id)}
          onDelete={() => handleDelete(task._id)}
        />
      ))}
    </Stack>
  );
};

export default TaskList;
