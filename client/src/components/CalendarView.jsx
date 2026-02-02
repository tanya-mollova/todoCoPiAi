import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  IconButton,
  Grid,
  CircularProgress,
  Alert,
  Chip,
} from '@mui/material';
import {
  ChevronLeft as PrevIcon,
  ChevronRight as NextIcon,
  Today as TodayIcon,
} from '@mui/icons-material';
import { useGetTasksQuery } from '../features/tasks/taskApi';
import { useDispatch } from 'react-redux';
import { openEditDialog } from '../features/ui/uiSlice';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function CalendarView() {
  const dispatch = useDispatch();
  const [currentDate, setCurrentDate] = useState(new Date());
  const { data: tasks = [], isLoading, isError, error } = useGetTasksQuery({});

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startingDay = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const goToPrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const getTasksForDate = (day) => {
    const dateStr = new Date(year, month, day).toDateString();
    return tasks.filter((task) => {
      const taskDate = new Date(task.createdAt).toDateString();
      return taskDate === dateStr;
    });
  };

  const isToday = (day) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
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

  // Generate calendar grid
  const calendarDays = [];
  for (let i = 0; i < startingDay; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <Paper sx={{ p: 3 }}>
      {/* Calendar Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={goToPrevMonth}>
          <PrevIcon />
        </IconButton>
        <IconButton onClick={goToNextMonth}>
          <NextIcon />
        </IconButton>
        <IconButton onClick={goToToday} sx={{ mr: 2 }}>
          <TodayIcon />
        </IconButton>
        <Typography variant="h5">
          {MONTHS[month]} {year}
        </Typography>
      </Box>

      {/* Day Headers */}
      <Grid container spacing={1} sx={{ mb: 1 }}>
        {DAYS.map((day) => (
          <Grid item xs key={day} sx={{ textAlign: 'center' }}>
            <Typography variant="subtitle2" color="text.secondary" fontWeight="bold">
              {day}
            </Typography>
          </Grid>
        ))}
      </Grid>

      {/* Calendar Grid */}
      <Grid container spacing={1}>
        {calendarDays.map((day, index) => (
          <Grid item xs key={index}>
            <Paper
              variant="outlined"
              sx={{
                minHeight: 100,
                p: 1,
                bgcolor: day && isToday(day) ? 'primary.light' : 'background.paper',
                opacity: day ? 1 : 0.3,
              }}
            >
              {day && (
                <>
                  <Typography
                    variant="body2"
                    fontWeight={isToday(day) ? 'bold' : 'normal'}
                    color={isToday(day) ? 'white' : 'text.primary'}
                  >
                    {day}
                  </Typography>
                  <Box sx={{ mt: 0.5 }}>
                    {getTasksForDate(day).slice(0, 2).map((task) => (
                      <Chip
                        key={task._id}
                        label={task.title}
                        size="small"
                        sx={{
                          mb: 0.5,
                          maxWidth: '100%',
                          fontSize: '0.7rem',
                          height: 20,
                          cursor: 'pointer',
                        }}
                        color={
                          task.status === 'completed'
                            ? 'success'
                            : task.status === 'in-progress'
                            ? 'info'
                            : 'warning'
                        }
                        onClick={() => dispatch(openEditDialog(task._id))}
                      />
                    ))}
                    {getTasksForDate(day).length > 2 && (
                      <Typography variant="caption" color="text.secondary">
                        +{getTasksForDate(day).length - 2} more
                      </Typography>
                    )}
                  </Box>
                </>
              )}
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
}

export default CalendarView;
