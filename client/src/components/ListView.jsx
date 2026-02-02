import { useSelector } from 'react-redux';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import { useGetTasksQuery } from '../features/tasks/taskApi';
import TaskCard from './TaskCard';
import FilterToolbar from './FilterToolbar';

function ListView() {
  const { filterStatus, sortBy, sortOrder, searchQuery } = useSelector((state) => state.ui);

  const queryParams = {
    ...(filterStatus && { status: filterStatus }),
    sortBy,
    order: sortOrder,
  };

  const { data: tasks = [], isLoading, isError, error } = useGetTasksQuery(queryParams);

  // Client-side search filtering
  const filteredTasks = tasks.filter((task) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      task.title.toLowerCase().includes(query) ||
      (task.description && task.description.toLowerCase().includes(query))
    );
  });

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

  return (
    <Box>
      <FilterToolbar />

      {filteredTasks.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            {searchQuery || filterStatus ? 'No tasks match your filters' : 'No tasks yet'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {!searchQuery && !filterStatus && 'Click the + button to add your first task'}
          </Typography>
        </Box>
      ) : (
        <Box>
          {filteredTasks.map((task) => (
            <TaskCard key={task._id} task={task} />
          ))}
        </Box>
      )}
    </Box>
  );
}

export default ListView;
