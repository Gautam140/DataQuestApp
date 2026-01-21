'use client';
import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';
import Link from 'next/link';
import { Trophy, Medal, Crown, TrendingUp, ArrowLeft, Code, Brain } from 'lucide-react';

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const data = await api.getEnhancedLeaderboard();
      setLeaderboard(data);
    } catch (err) {
      console.error('Failed to load leaderboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-400">Loading leaderboard...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-yellow-950 to-slate-900 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard" className="text-sm text-gray-500 hover:text-white mb-4 flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
          <div className="flex items-center gap-4 mb-2">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center animate-bounce-slow">
              <Trophy className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400">
                Leaderboard
              </h1>
              <p className="text-gray-400">Top performers in Quizzes & Code Challenges</p>
            </div>
          </div>
        </div>

        {/* Top 3 Podium */}
        {leaderboard.length >= 3 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            {/* 2nd Place */}
            <div className="glass-panel p-6 rounded-2xl text-center mt-8 border-2 border-gray-400/30 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-gray-500/50">
                <Medal className="text-white" size={32} />
              </div>
              <div className="text-4xl font-bold text-gray-400 mb-2">2</div>
              <h3 className="font-bold text-lg mb-1">{leaderboard[1].name}</h3>
              <p className="text-2xl font-bold text-yellow-400 mb-2">{leaderboard[1].xp} XP</p>
              <div className="flex justify-center gap-3 text-xs text-gray-400">
                <div className="flex items-center gap-1">
                  <Brain size={12} />
                  {leaderboard[1].quizzesCompleted}
                </div>
                <div className="flex items-center gap-1">
                  <Code size={12} />
                  {leaderboard[1].challengesSolved}
                </div>
              </div>
            </div>

            {/* 1st Place */}
            <div className="glass-panel p-6 rounded-2xl text-center border-2 border-yellow-400/50 animate-fade-in shadow-2xl shadow-yellow-500/20">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-yellow-500/50 animate-pulse">
                <Crown className="text-white" size={40} />
              </div>
              <div className="text-5xl font-bold text-yellow-400 mb-2">1</div>
              <h3 className="font-bold text-xl mb-1">{leaderboard[0].name}</h3>
              <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400 mb-2">
                {leaderboard[0].xp} XP
              </p>
              <div className="flex justify-center gap-4 text-sm text-gray-300">
                <div className="flex items-center gap-1">
                  <Brain size={14} />
                  {leaderboard[0].quizzesCompleted} quizzes
                </div>
                <div className="flex items-center gap-1">
                  <Code size={14} />
                  {leaderboard[0].challengesSolved} code
                </div>
              </div>
            </div>

            {/* 3rd Place */}
            <div className="glass-panel p-6 rounded-2xl text-center mt-8 border-2 border-orange-600/30 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-orange-700 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-orange-600/50">
                <Medal className="text-white" size={32} />
              </div>
              <div className="text-4xl font-bold text-orange-500 mb-2">3</div>
              <h3 className="font-bold text-lg mb-1">{leaderboard[2].name}</h3>
              <p className="text-2xl font-bold text-yellow-400 mb-2">{leaderboard[2].xp} XP</p>
              <div className="flex justify-center gap-3 text-xs text-gray-400">
                <div className="flex items-center gap-1">
                  <Brain size={12} />
                  {leaderboard[2].quizzesCompleted}
                </div>
                <div className="flex items-center gap-1">
                  <Code size={12} />
                  {leaderboard[2].challengesSolved}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Rest of Leaderboard */}
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="bg-slate-800/50 px-6 py-4 border-b border-white/10">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="text-emerald-400" />
              All Rankings
            </h2>
          </div>
          <div className="divide-y divide-white/10">
            {leaderboard.map((user, index) => (
              <div
                key={user.rank}
                className={`px-6 py-4 flex items-center gap-4 hover:bg-white/5 transition-colors animate-fade-in`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0 ${
                  index === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white' :
                  index === 1 ? 'bg-gradient-to-br from-gray-400 to-gray-500 text-white' :
                  index === 2 ? 'bg-gradient-to-br from-orange-600 to-orange-700 text-white' :
                  'bg-slate-800 text-gray-400'
                }`}>
                  {user.rank}
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{user.name}</h3>
                  <div className="flex gap-4 text-sm text-gray-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Brain size={14} />
                      {user.quizzesCompleted} quizzes
                    </span>
                    <span className="flex items-center gap-1">
                      <Code size={14} />
                      {user.challengesSolved} challenges
                    </span>
                    <span>Level {user.level}</span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-bold text-yellow-400">{user.xp}</p>
                  <p className="text-xs text-gray-400">Total XP</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {leaderboard.length === 0 && (
          <div className="glass-panel p-12 rounded-2xl text-center">
            <Trophy className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">No Rankings Yet</h3>
            <p className="text-gray-400 mb-6">Be the first to complete a quiz or challenge!</p>
            <div className="flex gap-4 justify-center">
              <Link href="/quiz" className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105">
                Take a Quiz
              </Link>
              <Link href="/practice" className="inline-block bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105">
                Solve Code Challenge
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
