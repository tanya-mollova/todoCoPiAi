import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Container,
  Typography,
  AppBar,
  Toolbar,
  Fab,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
} from '@mui/material';
import {
  Add as AddIcon,
  ViewList as ListIcon,
  ViewKanban as BoardIcon,
  CalendarMonth as CalendarIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { setView, openAddDialog } from './features/ui/uiSlice';
import ListView from './components/ListView';
import BoardView from './components/BoardView';
import CalendarView from './components/CalendarView';
import TaskForm from './components/TaskForm';

function App() {
  const dispatch = useDispatch();
  const { view } = useSelector((state) => state.ui);

  const handleViewChange = (event, newView) => {
    if (newView !== null) {
      dispatch(setView(newView));
    }
  };

  const handleAddTask = () => {
    dispatch(openAddDialog());
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* App Bar */}
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <CheckCircleIcon sx={{ mr: 1 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            todoCoAi
          </Typography>

          {/* View Toggle */}
          <ToggleButtonGroup
            value={view}
            exclusive
            onChange={handleViewChange}
            size="small"
            sx={{
              bgcolor: 'rgba(255,255,255,0.1)',
              '& .MuiToggleButton-root': {
                color: 'rgba(255,255,255,0.7)',
                border: 'none',
                '&.Mui-selected': {
                  color: 'white',
                  bgcolor: 'rgba(255,255,255,0.2)',
                },
              },
            }}
          >
            <ToggleButton value="list">
              <Tooltip title="List View">
                <ListIcon />
              </Tooltip>
            </ToggleButton>
            <ToggleButton value="board">
              <Tooltip title="Board View">
                <BoardIcon />
              </Tooltip>
            </ToggleButton>
            <ToggleButton value="calendar">
              <Tooltip title="Calendar View">
                <CalendarIcon />
              </Tooltip>
            </ToggleButton>
          </ToggleButtonGroup>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
        {view === 'list' && <ListView />}
        {view === 'board' && <BoardView />}
        {view === 'calendar' && <CalendarView />}
      </Container>

      {/* Task Form Dialog */}
      <TaskForm />

      {/* Floating Action Button */}
      <Fab
        color="primary"
        aria-label="add task"
        onClick={handleAddTask}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
        }}
      >
        <AddIcon />
      </Fab>
    </Box>
  );
}

export default App;
