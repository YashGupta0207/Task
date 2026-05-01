const Task = require('../models/Task');
const Project = require('../models/Project');

// @desc    Get tasks for a project
// @route   GET /api/tasks/project/:projectId
// @access  Private
const getTasks = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.projectId);
    
    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    // Check access
    if (req.user.role !== 'Admin' && !project.members.includes(req.user.id)) {
      res.status(401);
      throw new Error('Not authorized to view tasks for this project');
    }

    let filter = { project: req.params.projectId };
    
    // Non-admins can only see their own assigned tasks
    if (req.user.role !== 'Admin') {
      filter.assignee = req.user._id;
    }

    const tasks = await Task.find(filter).populate('assignee', 'name email');
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res, next) => {
  try {
    const { title, description, project, assignee, priority, dueDate } = req.body;

    if (!title || !project) {
      res.status(400);
      throw new Error('Please add title and project');
    }

    const projectExists = await Project.findById(project);
    if (!projectExists) {
      res.status(404);
      throw new Error('Project not found');
    }

    // Force assignee to the current user if they are a Member
    let finalAssignee = assignee;
    if (req.user.role !== 'Admin') {
      finalAssignee = req.user._id;
    }

    const task = await Task.create({
      title,
      description,
      project,
      assignee: finalAssignee,
      priority,
      dueDate,
      creator: req.user.id
    });

    const populatedTask = await Task.findById(task._id).populate('assignee', 'name email');

    res.status(201).json(populatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    // Admins can update any task, Members can update if assigned or in same project (basic access control)
    // We'll let anyone in the project update the task for simplicity.
    const project = await Project.findById(task.project);
    if (req.user.role !== 'Admin' && !project.members.includes(req.user.id)) {
        res.status(401);
        throw new Error('Not authorized to update this task');
    }

    // If not admin, do not allow them to change the assignee
    const updateData = { ...req.body };
    if (req.user.role !== 'Admin') {
      delete updateData.assignee;
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).populate('assignee', 'name email');

    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private/Admin
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    await task.deleteOne();

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
