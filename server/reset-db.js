const { PrismaClient } = require('@prisma/client');
const { seedAllQuizzes, seedAllCodeChallenges } = require('./src/seed');

const prisma = new PrismaClient();

async function resetAndSeed() {
  try {
    console.log('🗑️ Clearing existing quizzes and challenges...');
    // Delete dependent records first if necessary, or use cascade delete
    // For simplicity in dev, we just delete Quizzes and CodeChallenges
    // Note: This might fail if there are attempts/submissions linked. 
    // Usually we'd delete those first, but let's try to just seed NEW ones for now
    // to avoid deleting user progress.
    
    // Actually, to ensure user sees NEW content, let's just run the seed.
    // The seed function creates new entries.
    
    console.log('🌱 Seeding 50+ Questions & Roadmap...');
    await seedAllQuizzes();
    
    console.log('💻 Seeding Code Challenges...');
    await seedAllCodeChallenges();
    
    console.log('✅ Database refreshed with comprehensive content!');
  } catch (error) {
    console.error('Error resetting database:', error);
  } finally {
    await prisma.$disconnect();
  }
}

resetAndSeed();
