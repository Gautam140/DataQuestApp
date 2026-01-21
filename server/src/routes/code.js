const express = require('express');
const router = express.Router();
const codeController = require('../controllers/codeController');
const { authenticateToken } = require('../middleware/authMiddleware');
const { seedAllCodeChallenges, seedAllQuizzes } = require('../seed');

router.get('/challenges', authenticateToken, codeController.getChallenges);
router.get('/challenges/:id', authenticateToken, codeController.getChallenge);
router.post('/submit', authenticateToken, codeController.submitCode);
router.post('/generate-challenge', authenticateToken, codeController.generateAIChallenge);
router.get('/enhanced-leaderboard', authenticateToken, codeController.getEnhancedLeaderboard);

// Manual seed routes (no API required)
router.post('/seed-challenges', async (req, res) => {
  try {
    const result = await seedAllCodeChallenges();
    res.json({ message: 'Code challenges seeded successfully!', ...result });
  } catch (error) {
    res.status(500).json({ message: 'Error seeding challenges', error: error.message });
  }
});

router.post('/seed-quiz', async (req, res) => {
  try {
    const result = await seedAllQuizzes();
    res.json({ message: 'All quizzes seeded successfully!', ...result });
  } catch (error) {
    res.status(500).json({ message: 'Error seeding quiz', error: error.message });
  }
});

module.exports = router;
