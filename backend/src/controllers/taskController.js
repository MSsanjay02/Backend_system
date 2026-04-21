const Task = require('../models/Task');

// @route   POST /api/v1/tasks
// @desc    Create a new task
// @access  Private
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate, tags } = req.validatedData;

    const task = new Task({
      title,
      description,
      status,
      priority,
      dueDate,
      tags,
      owner: req.user.id,
    });

    await task.save();

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/v1/tasks
// @desc    Get all tasks for current user (or all tasks for admin)
// @access  Private
exports.getTasks = async (req, res, next) => {
  try {
    let query;

    // Admin can see all tasks, users can only see their own
    if (req.user.role === 'admin') {
      query = Task.find();
    } else {
      query = Task.find({ owner: req.user.id });
    }

    const tasks = await query
      .populate('owner', 'name email')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/v1/tasks/:id
// @desc    Get a single task by ID
// @access  Private
exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('owner', 'name email')
      .populate('assignedTo', 'name email');

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Check if user is owner or admin
    if (req.user.role !== 'admin' && task.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this task',
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @route   PUT /api/v1/tasks/:id
// @desc    Update a task
// @access  Private
exports.updateTask = async (req, res, next) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Check if user is owner or admin
    if (req.user.role !== 'admin' && task.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this task',
      });
    }

    // Update fields
    const updateData = req.validatedData;
    Object.keys(updateData).forEach((key) => {
      task[key] = updateData[key];
    });

    await task.save();

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @route   DELETE /api/v1/tasks/:id
// @desc    Delete a task
// @access  Private
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Check if user is owner or admin
    if (req.user.role !== 'admin' && task.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this task',
      });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
