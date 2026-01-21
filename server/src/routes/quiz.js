const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const aiQuizController = require('../controllers/aiQuizController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.get('/quizzes', authenticateToken, quizController.getQuizzes);
router.get('/quizzes/:id', authenticateToken, quizController.getQuiz);
router.post('/quizzes/submit', authenticateToken, quizController.submitQuiz);
router.get('/leaderboard', authenticateToken, quizController.getLeaderboard);
router.get('/my-quizzes', authenticateToken, quizController.getMyQuizzes);
router.post('/seed-quizzes', quizController.seedQuizzes);

// AI Quiz routes
router.post('/generate-ai-quiz', authenticateToken, aiQuizController.generateAIQuiz);
router.get('/learning-roadmap', authenticateToken, aiQuizController.getLearningRoadmap);

module.exports = router;
