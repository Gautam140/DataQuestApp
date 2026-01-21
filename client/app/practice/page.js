'use client';
import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import Link from 'next/link';
import { Code, Trophy, Sparkles, ArrowLeft, Zap, CheckCircle } from 'lucide-react';

export default function PracticePage() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchChallenges();
  }, []);

  const fetchChallenges = async () => {
    try {
      const data = await api.getCodeChallenges();
      setChallenges(data);
    } catch (err) {
      console.error('Failed to load challenges:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateChallenge = async () => {
    setGenerating(true);
    try {
      await api.seedCodeChallenges();
      await fetchChallenges();
    } catch (err) {
      console.error('Failed to generate challenge:', err);
      alert('Failed to generate challenges: ' + err.message);
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-400">Loading challenges...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard" className="text-sm text-gray-500 hover:text-white mb-4 flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
          <div className="flex items-center gap-4 mb-2">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center animate-bounce-slow">
              <Code className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                Code Practice Arena
              </h1>
              <p className="text-gray-400">Write and run PySpark/Databricks code</p>
            </div>
          </div>
        </div>

        {/* Quick Generate Button */}
        <div className="glass-panel p-6 rounded-2xl mb-8">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Sparkles className="text-cyan-400" />
            Load Practice Challenges
          </h2>
          <button
            onClick={handleGenerateChallenge}
            disabled={generating}
            className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50"
          >
            {generating ? 'Loading Challenges...' : '📚 Load 3 Practice Challenges (Easy, Medium, Hard)'}
          </button>
          <p className="text-sm text-gray-400 mt-2 text-center">
            Click to load pre-made PySpark challenges
          </p>
        </div>

        {/* Challenges Grid */}
        {challenges.length === 0 ? (
          <div className="glass-panel p-12 rounded-2xl text-center">
            <Code className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">No Challenges Yet</h3>
            <p className="text-gray-400 mb-6">Generate your first coding challenge to get started!</p>
            <button
              onClick={handleGenerateChallenge}
              disabled={generating}
              className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50"
            >
              {generating ? 'Loading...' : 'Load Practice Challenges'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {challenges.map(challenge => (
              <Link
                key={challenge.id}
                href={`/practice/${challenge.id}`}
                className="group glass-panel p-6 rounded-2xl hover:scale-105 transition-all duration-300 border border-white/10 hover:border-cyan-500/50"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <Code className="text-white" size={24} />
                  </div>
                  <div className="flex gap-2">
                    {challenge.isCompleted && (
                      <CheckCircle className="text-green-400" size={20} />
                    )}
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      challenge.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                      challenge.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {challenge.difficulty}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                  {challenge.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {challenge.description}
                </p>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Zap size={16} />
                    <span>{challenge.xpReward} XP</span>
                  </div>
                  <span className="text-cyan-400 font-medium group-hover:translate-x-1 transition-transform inline-block">
                    {challenge.isCompleted ? 'Solve Again' : 'Start Coding'} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
