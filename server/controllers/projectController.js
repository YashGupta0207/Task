const Project = require('../models/Project');

// @desc    Get all projects for the logged in user
// @route   GET /api/projects
// @access  Private
const getProjects = async (req, res, next) => {
  try {
    let projects;

    if (req.user.role === 'Admin') {
      // Admin can see all projects or maybe just their own? Let's say all projects.
      projects = await Project.find().populate('creator', 'name email').populate('members', 'name email');
    } else {
      // Members see projects they are added to
      projects = await Project.find({ members: req.user._id }).populate('creator', 'name email').populate('members', 'name email');
    }

    res.status(200).json(projects);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Private
const getProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id).populate('creator', 'name email').populate('members', 'name email');

    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    // Check permissions
    if (req.user.role !== 'Admin' && !project.members.some(member => member._id.toString() === req.user.id)) {
      res.status(401);
      throw new Error('Not authorized to view this project');
    }

    res.status(200).json(project);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a project
// @route   POST /api/projects
// @access  Private/Admin
const createProject = async (req, res, next) => {
  try {
    const { name, description, members } = req.body;

    if (!name) {
      res.status(400);
      throw new Error('Please add a name for the project');
    }

    const project = await Project.create({
      name,
      description,
      creator: req.user.id,
      members: members ? [...members, req.user.id] : [req.user.id] // always include creator as member
    });

    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

// @desc    Update project members
// @route   PUT /api/projects/:id/members
// @access  Private/Admin
const updateProjectMembers = async (req, res, next) => {
  try {
    const { members } = req.body; // Array of user IDs

    const project = await Project.findById(req.params.id);

    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    project.members = members;
    await project.save();

    res.status(200).json(project);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private/Admin
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    await project.deleteOne();

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProjects,
  getProject,
  createProject,
  updateProjectMembers,
  deleteProject
};
