import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  CircularProgress,
  Typography,
  Divider,
} from '@mui/material';
import { closeAddDialog, closeEditDialog } from '../features/ui/uiSlice';
import {
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useGetTaskQuery,
} from '../features/tasks/taskApi';

const initialFormState = {
  name: '',
  title: '',
  description: '',
  status: 'in-progress',
  dueDate: '',
};

const formatDateTime = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleString();
};

function TaskForm() {
  const dispatch = useDispatch();
  const { isAddDialogOpen, isEditDialogOpen, selectedTaskId } = useSelector((state) => state.ui);
  const isOpen = isAddDialogOpen || isEditDialogOpen;
  const isEditMode = isEditDialogOpen && selectedTaskId;

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  const [createTask, { isLoading: isCreating }] = useCreateTaskMutation();
  const [updateTask, { isLoading: isUpdating }] = useUpdateTaskMutation();

  const { data: taskData, isLoading: isLoadingTask } = useGetTaskQuery(selectedTaskId, {
    skip: !selectedTaskId,
  });

  useEffect(() => {
    if (isEditMode && taskData) {
      setFormData({
        name: taskData.name || '',
        title: taskData.title || '',
        description: taskData.description || '',
        status: taskData.status || 'pending',
        dueDate: taskData.dueDate ? taskData.dueDate.split('T')[0] : '',
      });
    } else if (isAddDialogOpen) {
      setFormData(initialFormState);
    }
  }, [isEditMode, taskData, isAddDialogOpen]);

  const handleClose = () => {
    setFormData(initialFormState);
    setErrors({});
    if (isAddDialogOpen) {
      dispatch(closeAddDialog());
    } else {
      dispatch(closeEditDialog());
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (isEditMode) {
        await updateTask({ id: selectedTaskId, ...formData }).unwrap();
      } else {
        await createTask(formData).unwrap();
      }
      handleClose();
    } catch (error) {
      console.error('Failed to save task:', error);
    }
  };

  const isLoading = isCreating || isUpdating || isLoadingTask;

  return (
    <Dialog open={isOpen} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>{isEditMode ? 'Edit Task' : 'Add New Task'}</DialogTitle>
        <DialogContent>
          {isLoadingTask ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
              <FormControl fullWidth>
                <InputLabel>Name</InputLabel>
                <Select
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  label="Name"
                >
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="Tanya">Tanya</MenuItem>
                  <MenuItem value="Peter">Peter</MenuItem>
                  <MenuItem value="Dani">Dani</MenuItem>
                  <MenuItem value="Emi">Emi</MenuItem>
                </Select>
              </FormControl>

              <TextField
                name="title"
                label="Title"
                value={formData.title}
                onChange={handleChange}
                error={!!errors.title}
                helperText={errors.title}
                fullWidth
                required
              />

              <TextField
                name="description"
                label="Description"
                value={formData.description}
                onChange={handleChange}
                multiline
                rows={3}
                fullWidth
              />

              <TextField
                name="dueDate"
                label="Due Date"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />

              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  label="Status"
                >
                  <MenuItem value="in-progress">In Progress</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                </Select>
              </FormControl>

              {isEditMode && taskData && (
                <>
                  <Divider sx={{ mt: 1 }} />
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Typography variant="caption" color="text.secondary">
                      Created: {formatDateTime(taskData.createdAt)}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Last Updated: {formatDateTime(taskData.updatedAt)}
                    </Typography>
                  </Box>
                </>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isLoading}
          >
            {isLoading ? <CircularProgress size={24} /> : isEditMode ? 'Update' : 'Add Task'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default TaskForm;
