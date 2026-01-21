const { GoogleGenerativeAI } = require('@google/generative-ai');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Generate AI quiz with 10 questions (Fallback to Local Randomizer)
exports.generateAIQuiz = async (req, res) => {
  const { topic, difficulty, stage } = req.body;
  
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("No API Key configured");
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const prompt = `Generate a Databricks quiz with exactly 10 multiple-choice questions for ${topic} at ${difficulty} level (Stage ${stage}).

Requirements:
- Focus on Databricks, Apache Spark, Delta Lake, and Data Engineering
- Each question should have 4 options
- Include detailed explanations for learning
- Format as valid JSON

Return ONLY valid JSON in this exact format:
{
  "title": "Quiz title",
  "description": "Quiz description",
  "questions": [
    {
      "question": "Question text",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "correctAnswer": 0,
      "explanation": "Detailed explanation of the correct answer"
    }
  ]
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
    
    const quizData = JSON.parse(text);
    
    // Validate we have 10 questions
    if (!quizData.questions || quizData.questions.length < 10) {
      throw new Error("Failed to generate 10 valid questions");
    }

    // Create quiz in database
    const quiz = await prisma.quiz.create({
      data: {
        title: quizData.title,
        description: quizData.description,
        difficulty: difficulty || 'Medium',
        category: topic || 'Databricks',
        stage: stage || 1,
        requiredXP: (stage - 1) * 100,
        questions: {
          create: quizData.questions.slice(0, 10).map((q, index) => ({
            question: q.question,
            options: JSON.stringify(q.options),
            correctAnswer: q.correctAnswer,
            explanation: q.explanation,
            order: index + 1
          }))
        }
      },
      include: { questions: true }
    });

    res.json({ 
      message: 'AI Quiz generated successfully!', 
      quiz: {
        id: quiz.id,
        title: quiz.title,
        questionCount: quiz.questions.length
      }
    });

  } catch (error) {
    console.log('AI Generation failed/skipped, switching to Local Random Generator:', error.message);
    
    // FALLBACK: Generate a random quiz from local pool
    const localQuiz = generateLocalRandomQuiz(topic, difficulty, stage);
    
    const quiz = await prisma.quiz.create({
      data: {
        title: localQuiz.title,
        description: localQuiz.description,
        difficulty: difficulty || 'Medium',
        category: topic || 'Databricks',
        stage: stage || 1,
        requiredXP: (stage - 1) * 100,
        questions: {
          create: localQuiz.questions.map((q, index) => ({
            question: q.question,
            options: JSON.stringify(q.options),
            correctAnswer: q.correctAnswer,
            explanation: q.explanation,
            order: index + 1
          }))
        }
      },
      include: { questions: true }
    });

    return res.json({ 
      message: 'Quiz generated successfully (Local Mode)!', 
      quiz: {
        id: quiz.id,
        title: quiz.title,
        questionCount: quiz.questions.length
      }
    });
  }
};

// Internal Question Pool for Fallback
function generateLocalRandomQuiz(topic, difficulty, stage) {
  // Pool of 50+ questions to mix and match
  const allQuestions = [
    // DATABRICKS & SPARK
    { q: "What is the core engine of Databricks?", opts: ["Apache Kafka", "Apache Spark", "Apache Flink", "Hadoop"], a: 1, exp: "Databricks is built on Apache Spark." },
    { q: "What language is NOT supported by Databricks notebooks?", opts: ["Python", "Scala", "Go", "SQL"], a: 2, exp: "Go is not natively supported in Databricks notebooks." },
    { q: "What feature enables Time Travel in Delta Lake?", opts: ["Transaction Log", "Snapshots", "Checkpoints", "Backups"], a: 0, exp: "The transaction log records all changes, enabling time travel." },
    { q: "Which command removes old files in Delta Lake?", opts: ["DELETE", "REMOVE", "VACUUM", "PURGE"], a: 2, exp: "VACUUM removes files no longer referenced by the transaction log." },
    { q: "What provides ACID transactions in Databricks?", opts: ["Parquet", "Delta Lake", "CSV", "JSON"], a: 1, exp: "Delta Lake adds ACID transactions on top of object storage." },
    { q: "What is the default storage format in Databricks?", opts: ["Avro", "Delta", "Parquet", "ORC"], a: 1, exp: "Delta is the default format for all tables created in Databricks." },
    { q: "What is a Databricks Workspace?", opts: ["A database", "A collaborative environment", "A server", "A file"], a: 1, exp: "A Workspace is an environment for accessing Databricks assets." },
    { q: "What does DBFS stand for?", opts: ["Database File System", "Databricks File System", "Data Block File System", "Distributed File System"], a: 1, exp: "DBFS is the Databricks File System." },
    
    // PYSPARK
    { q: "How do you create a SparkSession?", opts: ["SparkSession.new()", "SparkSession.builder.getOrCreate()", "new SparkSession()", "SparkContext()"], a: 1, exp: "SparkSession.builder.getOrCreate() is the standard way." },
    { q: "Which operation is a Transformation?", opts: ["count()", "collect()", "filter()", "show()"], a: 2, exp: "filter() is a transformation (lazy), others are actions." },
    { q: "Which operation is an Action?", opts: ["select()", "groupBy()", "join()", "first()"], a: 3, exp: "first() triggers execution, making it an action." },
    { q: "What function adds a new column?", opts: ["addColumn", "withColumn", "newColumn", "append"], a: 1, exp: "withColumn() is used to add or replace columns." },
    { q: "What is a DataFrame?", opts: ["A list", "A distributed collection of data", "A dictionary", "A tuple"], a: 1, exp: "A DataFrame is a distributed collection of data organized into named columns." },
    { q: "What creates a physical plan in Spark?", opts: ["Catalyst Optimizer", "Tungsten", "DAG Scheduler", "Driver"], a: 0, exp: "The Catalyst Optimizer generates the physical execution plan." },
    { q: "What helps skip data scanning?", opts: ["Z-Ordering", "Partitioning", "Both", "None"], a: 2, exp: "Both Z-Ordering and Partitioning help in data skipping." },
    { q: "Which join type is fastest for small tables?", opts: ["Sort Merge", "Broadcast Hash", "Shuffle Hash", "Cartesian"], a: 1, exp: "Broadcast Hash Join is fastest as it avoids shuffling." },
    
    // MLFLOW
    { q: "What does MLflow Tracking do?", opts: ["Tracks user location", "Logs parameters and metrics", "Tracks database changes", "None"], a: 1, exp: "MLflow Tracking records parameters, metrics, and artifacts." },
    { q: "component of MLflow for managing models?", opts: ["MLflow Models", "MLflow Registry", "MLflow Projects", "MLflow Tracking"], a: 1, exp: "MLflow Model Registry manages the full lifecycle of ML models." }
  ];

  // Shuffle and pick 10
  const shuffled = allQuestions.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 10);

  return {
    title: `${topic || 'Databricks'} Random Challenge`,
    description: `A randomly generated quiz testing your knowledge on ${topic || 'Data Engineering'}. Generated at ${new Date().toLocaleTimeString()}.`,
    questions: selected.map(q => ({
      question: q.q,
      options: q.opts,
      correctAnswer: q.a,
      explanation: q.exp
    }))
  };
}

// Get learning roadmap
exports.getLearningRoadmap = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    // Get user's current XP
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { xp: true }
    });

    // Get all quizzes organized by stage
    const quizzes = await prisma.quiz.findMany({
      include: {
        questions: true,
        _count: { select: { attempts: true } },
        attempts: {
          where: { userId },
          orderBy: { completedAt: 'desc' },
          take: 1
        }
      },
      orderBy: [
        { stage: 'asc' },
        { createdAt: 'asc' }
      ]
    });

    // Organize into roadmap stages
    const roadmap = {};
    quizzes.forEach(quiz => {
      const stage = quiz.stage;
      if (!roadmap[stage]) {
        roadmap[stage] = {
          stage,
          title: `Stage ${stage}: ${getStageTitle(stage)}`,
          requiredXP: quiz.requiredXP,
          isUnlocked: user.xp >= quiz.requiredXP,
          quizzes: []
        };
      }

      const userAttempt = quiz.attempts[0];
      roadmap[stage].quizzes.push({
        id: quiz.id,
        title: quiz.title,
        description: quiz.description,
        difficulty: quiz.difficulty,
        questionCount: quiz.questions.length,
        isCompleted: !!userAttempt,
        bestScore: userAttempt ? userAttempt.score : null,
        totalQuestions: userAttempt ? userAttempt.totalQuestions : quiz.questions.length
      });
    });

    res.json({
      userXP: user.xp,
      stages: Object.values(roadmap)
    });
  } catch (error) {
    console.error('Roadmap error:', error);
    res.status(500).json({ message: 'Error fetching learning roadmap' });
  }
};

function getStageTitle(stage) {
  const titles = {
    1: 'Databricks Fundamentals',
    2: 'Apache Spark Basics',
    3: 'Delta Lake & Data Management',
    4: 'Advanced PySpark',
    5: 'MLflow & Machine Learning',
    6: 'Performance Optimization',
    7: 'Unity Catalog & Governance',
    8: 'Real-time Streaming',
    9: 'Advanced Analytics',
    10: 'Databricks Master'
  };
  return titles[stage] || `Advanced Level ${stage}`;
}

module.exports = {
  generateAIQuiz: exports.generateAIQuiz,
  getLearningRoadmap: exports.getLearningRoadmap
};
