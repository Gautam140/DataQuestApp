'use client';
import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import Link from 'next/link';
import { Brain, Trophy, Clock, Target, Sparkles } from 'lucide-react';

export default function QuizPage() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const data = await api.getQuizzes();
      setQuizzes(data);
    } catch (err) {
      console.error('Failed to load quizzes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSeedQuizzes = async () => {
    setSeeding(true);
    try {
      await api.seedQuizzes(); // This now calls seedAllQuizzes on server
      await fetchQuizzes();
    } catch (err) {
      console.error('Failed to seed quizzes:', err);
      // Fallback or alert
      alert('Failed to load roadmap: ' + err.message);
    } finally {
      setSeeding(false);
    }
  };

  const handleGenerateRandom = async () => {
    setSeeding(true);
    try {
      // Use generateAIQuiz but it will fallback to local randomizer if API fails
      await api.generateAIQuiz('Databricks', 'Medium', 1); 
      await fetchQuizzes();
    } catch (err) {
      console.error('Failed to generate random quiz:', err);
      alert('Error generating quiz: ' + err.message);
    } finally {
      setSeeding(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Brain className="w-16 h-16 text-blue-500 animate-pulse mx-auto mb-4" />
        <p className="text-gray-400">Loading quizzes...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <Link href="/dashboard" className="text-sm text-gray-500 hover:text-white mb-4 flex items-center gap-2">
              <span className="text-lg">←</span> Back to Dashboard
            </Link>
            <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
              Quiz Arena
            </h1>
            <p className="text-gray-400">Test your knowledge and climb the leaderboard!</p>
          </div>
          <Link href="/quiz/leaderboard" className="glass-panel px-6 py-3 rounded-xl hover:scale-105 transition-transform flex items-center gap-2">
            <Trophy className="text-yellow-400" size={20} />
            <span className="font-semibold">Leaderboard</span>
          </Link>
        </div>

        {/* Action Bar: Load Roadmap & Generate Random */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="glass-panel p-6 rounded-2xl flex items-center justify-between border border-purple-500/30">
                <div>
                    <h2 className="text-xl font-bold text-white mb-1">Learning Roadmap</h2>
                    <p className="text-sm text-gray-400">Load the standard certified path</p>
                </div>
                <button
                  onClick={handleSeedQuizzes}
                  disabled={seeding}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg transition-all"
                >
                  {seeding ? 'Loading...' : 'Load Roadmap'}
                </button>
            </div>

            <div className="glass-panel p-6 rounded-2xl flex items-center justify-between border border-pink-500/30">
                <div>
                    <h2 className="text-xl font-bold text-white mb-1">Quick Challenge</h2>
                    <p className="text-sm text-gray-400">Generate a random quiz request</p>
                </div>
                <button
                  onClick={handleGenerateRandom}
                  disabled={seeding}
                  className="bg-pink-600 hover:bg-pink-500 text-white font-bold py-2 px-4 rounded-lg transition-all"
                >
                  {seeding ? 'Generating...' : 'New Random Quiz'}
                </button>
            </div>
        </div>

        {/* Quizzes Grid */}
        {quizzes.length === 0 ? (
          <div className="glass-panel p-12 rounded-2xl text-center">
            <Sparkles className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">No Quizzes Yet</h3>
            <p className="text-gray-400 mb-6">Load the full 5-Stage Databricks Roadmap to get started!</p>
            <button
              onClick={handleSeedQuizzes}
              disabled={seeding}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50"
            >
              {seeding ? 'Loading Roadmap...' : 'Load Full Learning Roadmap (5 Stages)'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map(quiz => (
              <Link
                key={quiz.id}
                href={`/quiz/${quiz.id}`}
                className="group glass-panel p-6 rounded-2xl hover:scale-105 transition-all duration-300 border border-white/10 hover:border-purple-500/50"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <Brain className="text-white" size={24} />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    quiz.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                    quiz.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {quiz.difficulty}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
                  {quiz.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {quiz.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Target size={16} />
                    <span>{quiz.questions?.length || 0} Questions</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{(quiz.questions?.length || 0) * 2} min</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{quiz.category}</span>
                    <span className="text-blue-400 font-medium text-sm group-hover:translate-x-1 transition-transform inline-block">
                      Start Quiz →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
