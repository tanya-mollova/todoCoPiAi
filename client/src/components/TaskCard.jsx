import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
  Chip,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  MoreVert as MoreIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  CheckCircle as CompletedIcon,
  Schedule as PendingIcon,
  PlayArrow as InProgressIcon,
} from '@mui/icons-material';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useDeleteTaskMutation, useUpdateTaskMutation } from '../features/tasks/taskApi';
import { openEditDialog } from '../features/ui/uiSlice';

const statusConfig = {
  pending: { label: 'Pending', color: 'warning', icon: <PendingIcon fontSize="small" /> },
  'in-progress': { label: 'In Progress', color: 'info', icon: <InProgressIcon fontSize="small" /> },
  completed: { label: 'Completed', color: 'success', icon: <CompletedIcon fontSize="small" /> },
};

function TaskCard({ task }) {
  const dispatch = useDispatch();
  const [deleteTask] = useDeleteTaskMutation();
  const [updateTask] = useUpdateTaskMutation();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEdit = () => {
    handleMenuClose();
    dispatch(openEditDialog(task._id));
  };

  const handleDelete = async () => {
    handleMenuClose();
    await deleteTask(task._id);
  };

  const handleStatusChange = async (newStatus) => {
    handleMenuClose();
    await updateTask({ id: task._id, status: newStatus });
  };

  const status = statusConfig[task.status] || statusConfig.pending;

  return (
    <Card
      sx={{
        mb: 2,
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 4,
        },
      }}
      onClick={() => dispatch(openEditDialog(task._id))}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ flexGrow: 1, pr: 1 }}>
            <Typography
              variant="h6"
              sx={{
                textDecoration: task.status === 'completed' ? 'line-through' : 'none',
                color: task.status === 'completed' ? 'text.secondary' : 'text.primary',
              }}
            >
              {task.title}
            </Typography>
            {task.description && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mt: 1,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                }}
              >
                {task.description}
              </Typography>
            )}
          </Box>
          <IconButton
            size="small"
            onClick={handleMenuOpen}
            sx={{ ml: 1 }}
          >
            <MoreIcon />
          </IconButton>
        </Box>

        <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Chip
            icon={status.icon}
            label={status.label}
            size="small"
            color={status.color}
            variant="outlined"
          />
        </Box>
      </CardContent>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
        onClick={(e) => e.stopPropagation()}
      >
        <MenuItem onClick={handleEdit}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleStatusChange('pending')} disabled={task.status === 'pending'}>
          <ListItemIcon>
            <PendingIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Mark Pending</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleStatusChange('in-progress')} disabled={task.status === 'in-progress'}>
          <ListItemIcon>
            <InProgressIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Mark In Progress</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleStatusChange('completed')} disabled={task.status === 'completed'}>
          <ListItemIcon>
            <CompletedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Mark Completed</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>
    </Card>
  );
}

export default TaskCard;
