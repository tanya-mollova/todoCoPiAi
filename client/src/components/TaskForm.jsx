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
} from '@mui/material';
import { closeAddDialog, closeEditDialog } from '../features/ui/uiSlice';
import {
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useGetTaskQuery,
} from '../features/tasks/taskApi';

const initialFormState = {
  title: '',
  description: '',
  status: 'pending',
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
        title: taskData.title || '',
        description: taskData.description || '',
        status: taskData.status || 'pending',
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
              <TextField
                name="title"
                label="Title"
                value={formData.title}
                onChange={handleChange}
                error={!!errors.title}
                helperText={errors.title}
                fullWidth
                autoFocus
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

              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  label="Status"
                >
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="in-progress">In Progress</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                </Select>
              </FormControl>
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
