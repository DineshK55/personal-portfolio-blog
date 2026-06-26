const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const authController = require('../controllers/authController');
const blogController = require('../controllers/blogController');
const projectController = require('../controllers/projectController');
const profileController = require('../controllers/profileController');
const messageController = require('../controllers/messageController');

// --- Auth Routes ---
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.get('/auth/me', authMiddleware, authController.me);

// --- Profile Routes ---
router.get('/profile', profileController.getProfile);
router.put('/profile', authMiddleware, profileController.updateProfile);

// --- Blog Routes ---
router.get('/blogs', blogController.getBlogs);
router.get('/blogs/:id', blogController.getBlogById);
router.post('/blogs', authMiddleware, blogController.createBlog);
router.put('/blogs/:id', authMiddleware, blogController.updateBlog);
router.delete('/blogs/:id', authMiddleware, blogController.deleteBlog);

// --- Project Routes ---
router.get('/projects', projectController.getProjects);
router.post('/projects', authMiddleware, projectController.createProject);
router.put('/projects/:id', authMiddleware, projectController.updateProject);
router.delete('/projects/:id', authMiddleware, projectController.deleteProject);

// --- Message Routes ---
router.post('/messages', messageController.createMessage);
router.get('/messages', authMiddleware, messageController.getMessages);
router.patch('/messages/:id/read', authMiddleware, messageController.markAsRead);

module.exports = router;
