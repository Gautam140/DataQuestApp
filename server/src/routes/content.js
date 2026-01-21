const express = require('express');
const router = express.Router();
const contentController = require('../controllers/contentController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.get('/courses', authenticateToken, contentController.getCourses);
router.get('/lessons/:id', authenticateToken, contentController.getLesson);
router.post('/generate-exercise', authenticateToken, contentController.generateExercise);
router.post('/exercises/submit', authenticateToken, contentController.submitExercise);

module.exports = router;
