import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Chip,
  Box,
  Checkbox,
  Stack,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import moment from "moment";

type TaskCardProps = {
  title: string;
  description: string;
  dueDate: string;
  priority: "Low" | "Medium" | "High";
  completed: boolean;
  onToggleComplete: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

const priorityStyles: Record<
  "Low" | "Medium" | "High",
  { bg: string; color: string }
> = {
  Low: { bg: "#E6F4EA", color: "#2E7D32" },
  Medium: { bg: "#FFF4E5", color: "#ED6C02" },
  High: { bg: "#FDE7E9", color: "#D32F2F" },
};

const TaskCard = ({
  title,
  description,
  dueDate,
  priority,
  completed,
  onToggleComplete,
  onEdit,
  onDelete,
}: TaskCardProps) => {
  return (
    <Card
      elevation={4}
      sx={{
        borderRadius: "16px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
        mb: 2,
        p: 1,
        backgroundColor: "#fff",
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          padding: "12px 16px !important",
        }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <Stack direction="row" alignItems="center">
            <Checkbox
              checked={completed}
              onChange={onToggleComplete}
              disableRipple
              size="large"
              sx={{
                borderRadius: "50%",
                color: "#C4C4C4",
                "&.Mui-checked": {
                  color: "#2E7D32",
                },
                "& .MuiSvgIcon-root": {
                  fontSize: 22,
                  borderRadius: "50%",
                },
                "&:hover": {
                  backgroundColor: "transparent",
                },
              }}
            />
            <Typography
              sx={{
                fontSize: "23px",
                fontWeight: 600,
                textDecoration: completed ? "line-through" : "none",
                color: completed ? "#9ca3af" : "#1f2937",
              }}
            >
              {title}
            </Typography>
          </Stack>

          <Typography
            sx={{
              fontSize: "16px",
              color: "#6b7280",
              textDecoration: completed ? "line-through" : "none",
              marginLeft: "10px",
              marginBottom: "6px",
            }}
          >
            {description}
          </Typography>

          <Box display="flex" alignItems="center" gap={1} mt={1.5} ml={"10px"}>
            <Typography
              sx={{ fontSize: "14px", color: "#6b7280", fontWeight: 400 }}
            >
              Due: {moment(dueDate).format("DD/MM/YYYY")}
            </Typography>
            <Chip
              label={priority}
              size="small"
              sx={{
                fontSize: "12px",
                fontWeight: 600,
                borderRadius: "8px",
                height: "22px",
                backgroundColor: priorityStyles[priority].bg,
                color: priorityStyles[priority].color,
              }}
            />
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 1, ml: 2 }}>
          <IconButton
            onClick={onEdit}
            sx={{
              backgroundColor: "#E6F0FF",
              color: "#1976D2",
              "&:hover": { backgroundColor: "#D6E5FF" },
            }}
          >
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            onClick={onDelete}
            sx={{
              backgroundColor: "#FDE7E9",
              color: "#D32F2F",
              "&:hover": { backgroundColor: "#F9C8CC" },
            }}
          >
            <Delete fontSize="small" />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TaskCard;
