const { PrismaClient } = require('@prisma/client');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const prisma = new PrismaClient();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Get all code challenges
exports.getChallenges = async (req, res) => {
  try {
    const challenges = await prisma.codeChallenge.findMany({
      include: {
        _count: { select: { submissions: true } },
        submissions: {
          where: { userId: req.user.userId, isPassed: true },
          take: 1
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    const challengesWithStatus = challenges.map(c => ({
      ...c,
      isCompleted: c.submissions.length > 0,
      submissions: undefined
    }));

    res.json(challengesWithStatus);
  } catch (error) {
    console.error('Get challenges error:', error);
    res.status(500).json({ message: 'Error fetching challenges' });
  }
};

// Get single challenge
exports.getChallenge = async (req, res) => {
  try {
    const { id } = req.params;
    const challenge = await prisma.codeChallenge.findUnique({
      where: { id }
    });
    
    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });
    
    res.json(challenge);
  } catch (error) {
    console.error('Get challenge error:', error);
    res.status(500).json({ message: 'Error fetching challenge' });
  }
};

// Submit code and check output
exports.submitCode = async (req, res) => {
  try {
    const { challengeId, code } = req.body;
    const userId = req.user.userId;

    const challenge = await prisma.codeChallenge.findUnique({
      where: { id: challengeId }
    });

    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });

    // Use AI to evaluate the code
    let output = '';
    let isPassed = false;
    let feedback = '';

    try {
      if (process.env.GEMINI_API_KEY) {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        
        const prompt = `You are a PySpark code evaluator. 
        
Challenge: ${challenge.title}
Expected Output: ${challenge.expectedOutput}
Test Cases: ${challenge.testCases}

User's Code:
\`\`\`python
${code}
\`\`\`

Evaluate if this code would produce the expected output. Return JSON:
{
  "isPassed": true/false,
  "output": "simulated output or error message",
  "feedback": "brief feedback on the code"
}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
        
        const evaluation = JSON.parse(text);
        output = evaluation.output;
        isPassed = evaluation.isPassed;
        feedback = evaluation.feedback;
      } else {
        // Fallback: Simple check if code contains expected keywords
        const testCases = JSON.parse(challenge.testCases);
        isPassed = testCases.some(tc => code.includes(tc));
        output = isPassed ? challenge.expectedOutput : 'Code execution simulated';
        feedback = isPassed ? 'Great job!' : 'Try again! Check the expected output.';
      }
    } catch (err) {
      console.error('Evaluation error:', err);
      output = 'Error evaluating code';
      feedback = 'Please check your syntax';
    }

    // Save submission
    const xpEarned = isPassed ? challenge.xpReward : 0;
    const submission = await prisma.codeSubmission.create({
      data: {
        userId,
        challengeId,
        code,
        output,
        isPassed,
        xpEarned
      }
    });

    // Award XP if passed
    if (isPassed) {
      await prisma.user.update({
        where: { id: userId },
        data: { xp: { increment: xpEarned } }
      });
    }

    res.json({
      submissionId: submission.id,
      isPassed,
      output,
      feedback,
      xpEarned
    });
  } catch (error) {
    console.error('Submit code error:', error);
    res.status(500).json({ message: 'Error submitting code' });
  }
};

// Generate AI coding challenge
exports.generateAIChallenge = async (req, res) => {
  try {
    const { topic, difficulty } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(400).json({ 
        message: 'Gemini API key not configured' 
      });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const prompt = `Generate a PySpark/Databricks coding challenge for ${topic} at ${difficulty} level.

Return ONLY valid JSON:
{
  "title": "Challenge title",
  "description": "Detailed description of what to build",
  "starterCode": "# Starter code template",
  "expectedOutput": "Expected output description",
  "testCases": ["keyword1", "keyword2", "keyword3"],
  "hints": "Helpful hints"
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
    
    const challengeData = JSON.parse(text);
    
    const challenge = await prisma.codeChallenge.create({
      data: {
        title: challengeData.title,
        description: challengeData.description,
        difficulty: difficulty || 'Medium',
        starterCode: challengeData.starterCode,
        expectedOutput: challengeData.expectedOutput,
        testCases: JSON.stringify(challengeData.testCases),
        hints: challengeData.hints,
        xpReward: difficulty === 'Easy' ? 15 : difficulty === 'Hard' ? 30 : 20
      }
    });

    res.json({ 
      message: 'Challenge generated!', 
      challengeId: challenge.id 
    });
  } catch (error) {
    console.error('Generate challenge error:', error);
    res.status(500).json({ message: 'Error generating challenge' });
  }
};

// Get enhanced leaderboard with quiz + code scores
exports.getEnhancedLeaderboard = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { xp: 'desc' },
      take: 10,
      select: {
        id: true,
        name: true,
        email: true,
        xp: true,
        level: true,
        _count: { 
          select: { 
            quizAttempts: true,
            codeSubmissions: { where: { isPassed: true } }
          } 
        }
      }
    });

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      name: user.name || user.email,
      xp: user.xp,
      level: user.level,
      quizzesCompleted: user._count.quizAttempts,
      challengesSolved: user._count.codeSubmissions
    }));

    res.json(leaderboard);
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({ message: 'Error fetching leaderboard' });
  }
};

module.exports = {
  getChallenges: exports.getChallenges,
  getChallenge: exports.getChallenge,
  submitCode: exports.submitCode,
  generateAIChallenge: exports.generateAIChallenge,
  getEnhancedLeaderboard: exports.getEnhancedLeaderboard
};
