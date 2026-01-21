const { PrismaClient } = require('@prisma/client');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const prisma = new PrismaClient();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'dummy_key');

exports.getCourses = async (req, res) => {
  try {
    const courses = await prisma.course.findMany({
      include: { modules: true }
    });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching courses' });
  }
};

exports.getLesson = async (req, res) => {
  try {
    const { id } = req.params;
    const lesson = await prisma.lesson.findUnique({
      where: { id },
      include: { exercises: true }
    });
    
    if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
    
    // Check if user has progress
    // const progress = await prisma.userProgress.findUnique(...) 
    
    res.json(lesson);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching lesson' });
  }
};

// AI Dungeon Master Implementation
exports.generateExercise = async (req, res) => {
  try {
    const { topic, difficulty } = req.body;
    
    // For now, if no API key is present, return a fallback to avoid crashing during dev without key
    if (!process.env.GEMINI_API_KEY) {
       return res.json({
         prompt: `(AI Generated) Practice ${topic} at ${difficulty} level.`,
         starterCode: `# Write your code here for ${topic}`,
         solution: `print("Solution for ${topic}")`
       });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `Generate a Data & AI coding exercise for ${topic} at ${difficulty} level. 
    Return JSON with: prompt, starterCode, solution. 
    Context: Databricks, PySpark, SQL.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Naive parsing, in production use structured output or better parsing
    const exerciseData = JSON.parse(text.replace(/```json/g, '').replace(/```/g, ''));
    
    res.json(exerciseData);
  } catch (error) {
    console.error('AI Generation error:', error);
    res.status(500).json({ message: 'Failed to generate exercise' });
  }
};

exports.submitExercise = async (req, res) => {
  try {
    const { exerciseId, code } = req.body;
    const userId = req.user.userId;
    
    // logic to validate code (could be AI based validation too)
    // For prototype, we just mark as complete
    
    // Update USER XP
    await prisma.user.update({
      where: { id: userId },
      data: { xp: { increment: 50 } }
    });

    res.json({ success: true, message: 'Exercise completed!', xpEarned: 50 });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting exercise' });
  }
};
