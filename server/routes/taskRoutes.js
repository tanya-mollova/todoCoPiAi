import express from 'express';
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  bulkUpdateTasks,
} from '../controllers/taskController.js';

const router = express.Router();

router.route('/').get(getTasks).post(createTask);

router.route('/bulk-update').patch(bulkUpdateTasks);

router.route('/:id').get(getTask).put(updateTask).delete(deleteTask);

export default router;
