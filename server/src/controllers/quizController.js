const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get all quizzes
exports.getQuizzes = async (req, res) => {
  try {
    const quizzes = await prisma.quiz.findMany({
      include: {
        questions: true,
        _count: { select: { attempts: true } }
      }
    });
    res.json(quizzes);
  } catch (error) {
    console.error('Get quizzes error:', error);
    res.status(500).json({ message: 'Error fetching quizzes' });
  }
};

// Get single quiz with questions
exports.getQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const quiz = await prisma.quiz.findUnique({
      where: { id },
      include: {
        questions: {
          orderBy: { order: 'asc' },
          select: {
            id: true,
            question: true,
            options: true,
            order: true
            // Don't send correctAnswer or explanation yet
          }
        }
      }
    });
    
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    
    res.json(quiz);
  } catch (error) {
    console.error('Get quiz error:', error);
    res.status(500).json({ message: 'Error fetching quiz' });
  }
};

// Submit quiz attempt
exports.submitQuiz = async (req, res) => {
  try {
    const { quizId, answers } = req.body; // answers is array of selected indices
    const userId = req.user.userId;

    // Get quiz with questions
    const quiz = await prisma.quiz.findUnique({
      where: { id: quizId },
      include: { questions: { orderBy: { order: 'asc' } } }
    });

    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    // Calculate score and prepare feedback
    let score = 0;
    const feedback = quiz.questions.map((q, index) => {
      const userAnswer = answers[index];
      const isCorrect = userAnswer === q.correctAnswer;
      if (isCorrect) score++;

      return {
        questionId: q.id,
        question: q.question,
        userAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation,
        options: JSON.parse(q.options)
      };
    });

    // Save attempt
    const attempt = await prisma.quizAttempt.create({
      data: {
        userId,
        quizId,
        score,
        totalQuestions: quiz.questions.length,
        answers: JSON.stringify(answers)
      }
    });

    // Award XP
    const xpEarned = score * 10; // 10 XP per correct answer
    await prisma.user.update({
      where: { id: userId },
      data: { xp: { increment: xpEarned } }
    });

    res.json({
      attemptId: attempt.id,
      score,
      totalQuestions: quiz.questions.length,
      percentage: Math.round((score / quiz.questions.length) * 100),
      xpEarned,
      feedback
    });
  } catch (error) {
    console.error('Submit quiz error:', error);
    res.status(500).json({ message: 'Error submitting quiz' });
  }
};

// Get leaderboard
exports.getLeaderboard = async (req, res) => {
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
        _count: { select: { quizAttempts: true } }
      }
    });

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      name: user.name || user.email,
      xp: user.xp,
      level: user.level,
      quizzesCompleted: user._count.quizAttempts
    }));

    res.json(leaderboard);
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({ message: 'Error fetching leaderboard' });
  }
};

// Get user's quiz history
exports.getMyQuizzes = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const attempts = await prisma.quizAttempt.findMany({
      where: { userId },
      include: {
        quiz: {
          select: {
            id: true,
            title: true,
            difficulty: true,
            category: true
          }
        }
      },
      orderBy: { completedAt: 'desc' }
    });

    res.json(attempts);
  } catch (error) {
    console.error('Get my quizzes error:', error);
    res.status(500).json({ message: 'Error fetching quiz history' });
  }
};

// Seed sample quizzes (for development)
exports.seedQuizzes = async (req, res) => {
  try {
    const sampleQuiz = await prisma.quiz.create({
      data: {
        title: "Data Engineering Fundamentals",
        description: "Test your knowledge of data engineering basics",
        difficulty: "Medium",
        category: "Data Engineering",
        questions: {
          create: [
            {
              question: "What is Apache Spark primarily used for?",
              options: JSON.stringify([
                "Web development",
                "Large-scale data processing",
                "Mobile app development",
                "Database management"
              ]),
              correctAnswer: 1,
              explanation: "Apache Spark is a unified analytics engine for large-scale data processing. It provides high-level APIs and an optimized engine that supports general execution graphs.",
              order: 1
            },
            {
              question: "Which of the following is NOT a component of the Databricks Lakehouse?",
              options: JSON.stringify([
                "Delta Lake",
                "Unity Catalog",
                "MongoDB Atlas",
                "MLflow"
              ]),
              correctAnswer: 2,
              explanation: "MongoDB Atlas is a separate cloud database service. The Databricks Lakehouse includes Delta Lake for storage, Unity Catalog for governance, and MLflow for ML lifecycle management.",
              order: 2
            },
            {
              question: "What does ETL stand for?",
              options: JSON.stringify([
                "Extract, Transform, Load",
                "Execute, Test, Launch",
                "Evaluate, Train, Learn",
                "Encode, Transfer, Link"
              ]),
              correctAnswer: 0,
              explanation: "ETL stands for Extract, Transform, Load - a process in data warehousing responsible for pulling data from source systems, converting it to a proper format, and loading it into a data warehouse.",
              order: 3
            }
          ]
        }
      }
    });

    res.json({ message: 'Sample quiz created', quizId: sampleQuiz.id });
  } catch (error) {
    console.error('Seed error:', error);
    res.status(500).json({ message: 'Error seeding quizzes' });
  }
};
