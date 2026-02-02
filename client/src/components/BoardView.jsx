import { Box, Typography, Paper, CircularProgress, Alert, Chip } from '@mui/material';
import {
  Schedule as PendingIcon,
  PlayArrow as InProgressIcon,
  CheckCircle as CompletedIcon,
} from '@mui/icons-material';
import { useGetTasksQuery, useUpdateTaskMutation } from '../features/tasks/taskApi';
import TaskCard from './TaskCard';

const columns = [
  { id: 'pending', title: 'Pending', color: '#ed6c02', icon: <PendingIcon /> },
  { id: 'in-progress', title: 'In Progress', color: '#0288d1', icon: <InProgressIcon /> },
  { id: 'completed', title: 'Completed', color: '#2e7d32', icon: <CompletedIcon /> },
];

function BoardView() {
  const { data: tasks = [], isLoading, isError, error } = useGetTasksQuery({});
  const [updateTask] = useUpdateTaskMutation();

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (e, status) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      await updateTask({ id: taskId, status });
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Error loading tasks: {error?.data?.message || 'Something went wrong'}
      </Alert>
    );
  }

  const getTasksByStatus = (status) => tasks.filter((task) => task.status === status);

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
        gap: 3,
      }}
    >
      {columns.map((column) => (
        <Paper
          key={column.id}
          sx={{
            p: 2,
            minHeight: 400,
            bgcolor: 'grey.50',
            borderTop: `4px solid ${column.color}`,
          }}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, column.id)}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
            <Box sx={{ color: column.color }}>{column.icon}</Box>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              {column.title}
            </Typography>
            <Chip
              label={getTasksByStatus(column.id).length}
              size="small"
              sx={{ bgcolor: column.color, color: 'white' }}
            />
          </Box>

          <Box>
            {getTasksByStatus(column.id).length === 0 ? (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textAlign: 'center', py: 4 }}
              >
                No tasks
              </Typography>
            ) : (
              getTasksByStatus(column.id).map((task) => (
                <Box
                  key={task._id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, task._id)}
                  sx={{ cursor: 'grab', '&:active': { cursor: 'grabbing' } }}
                >
                  <TaskCard task={task} />
                </Box>
              ))
            )}
          </Box>
        </Paper>
      ))}
    </Box>
  );
}

export default BoardView;
