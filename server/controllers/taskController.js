import Task from '../models/Task.js';

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Public
export const getTasks = async (req, res, next) => {
  try {
    const { status, priority, sortBy, order } = req.query;

    // Build filter object
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    // Build sort object
    let sort = { order: 1, createdAt: -1 };
    if (sortBy) {
      sort = { [sortBy]: order === 'desc' ? -1 : 1 };
    }

    const tasks = await Task.find(filter).sort(sort);
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Public
export const getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a task
// @route   POST /api/tasks
// @access  Public
export const createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Public
export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Public
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    res.json({ id: req.params.id, message: 'Task removed' });
  } catch (error) {
    next(error);
  }
};

// @desc    Bulk update tasks (for reordering)
// @route   PATCH /api/tasks/bulk-update
// @access  Public
export const bulkUpdateTasks = async (req, res, next) => {
  try {
    const { tasks } = req.body;

    const bulkOps = tasks.map((task) => ({
      updateOne: {
        filter: { _id: task._id },
        update: { $set: { order: task.order } },
      },
    }));

    await Task.bulkWrite(bulkOps);
    res.json({ message: 'Tasks updated successfully' });
  } catch (error) {
    next(error);
  }
};
