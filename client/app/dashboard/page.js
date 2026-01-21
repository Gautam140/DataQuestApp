'use client';
import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Trophy, Star, BookOpen, Brain, Award, TrendingUp, Map, Code } from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userData = await api.getMe();
        setUser(userData);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (loading) return <div className="p-10 text-center text-blue-400">Loading your quest...</div>;
  if (!user) return <div className="p-10 text-center text-red-500">Failed to load user data.</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* User Stats Hero */}
        <div className="glass-panel p-8 rounded-2xl flex flex-col md:flex-row justify-between items-center shadow-2xl shadow-blue-900/20 animate-fade-in-up">
          <div>
            <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
              Welcome, {user.name || 'Hero'}!
            </h1>
            <p className="text-gray-400">Ready to conquer new data realms?</p>
          </div>
          
          <div className="flex gap-6 mt-6 md:mt-0 items-center">
            <div className="flex gap-4">
              <div className="flex items-center gap-3 bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:scale-105 transition-transform">
                <Trophy className="text-yellow-400 w-8 h-8" />
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Level</p>
                  <p className="text-2xl font-bold text-white">{user.level}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:scale-105 transition-transform">
                <Star className="text-purple-400 w-8 h-8" />
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">XP</p>
                  <p className="text-2xl font-bold text-white">{user.xp}</p>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="glass-panel px-6 py-3 rounded-xl hover:scale-105 transition-transform border border-red-500/30 hover:border-red-500 text-red-400 hover:text-red-300 font-semibold"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/quiz/roadmap" className="group glass-panel p-6 rounded-2xl border border-white/10 hover:border-indigo-500/50 hover:scale-105 transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                <Brain className="text-white" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">Learning Roadmap</h3>
                <p className="text-sm text-gray-400">Structured path</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm">Follow the roadmap to master Databricks!</p>
            <div className="mt-4 flex items-center text-indigo-400 font-medium text-sm">
              View Roadmap <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>

          <Link href="/quiz" className="group glass-panel p-6 rounded-2xl border border-white/10 hover:border-purple-500/50 hover:scale-105 transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                <Brain className="text-white" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">Quiz Arena</h3>
                <p className="text-sm text-gray-400">Test your skills</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm">Take quizzes and earn XP to level up!</p>
            <div className="mt-4 flex items-center text-purple-400 font-medium text-sm">
              Start Quiz <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>

          <Link href="/quiz/leaderboard" className="group glass-panel p-6 rounded-2xl border border-white/10 hover:border-yellow-500/50 hover:scale-105 transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                <Trophy className="text-white" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">Leaderboard</h3>
                <p className="text-sm text-gray-400">Top performers</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm">See how you rank against others!</p>
            <div className="mt-4 flex items-center text-yellow-400 font-medium text-sm">
              View Rankings <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>

          <Link href="/practice" className="group glass-panel p-6 rounded-2xl border border-white/10 hover:border-cyan-500/50 hover:scale-105 transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                <Code className="text-white" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">Practice Arena</h3>
                <p className="text-sm text-gray-400">Code challenges</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm">Write and run PySpark code!</p>
            <div className="mt-4 flex items-center text-cyan-400 font-medium text-sm">
              Start Coding <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>

          <div className="group glass-panel p-6 rounded-2xl border border-white/10 hover:border-blue-500/50 hover:scale-105 transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                <Award className="text-white" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">Achievements</h3>
                <p className="text-sm text-gray-400">Your badges</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm">Collect badges as you progress!</p>
            <div className="mt-4 flex items-center text-blue-400 font-medium text-sm">
              Coming Soon <span className="ml-2">✨</span>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="glass-panel p-6 rounded-2xl border border-white/10">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="text-emerald-400" /> Your Progress
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-slate-800/30 rounded-xl">
              <p className="text-3xl font-bold text-white mb-1">{user.quizAttempts?.length || 0}</p>
              <p className="text-sm text-gray-400">Quizzes Completed</p>
            </div>
            <div className="text-center p-4 bg-slate-800/30 rounded-xl">
              <p className="text-3xl font-bold text-white mb-1">{user.xp}</p>
              <p className="text-sm text-gray-400">Total XP Earned</p>
            </div>
            <div className="text-center p-4 bg-slate-800/30 rounded-xl">
              <p className="text-3xl font-bold text-white mb-1">{user.level}</p>
              <p className="text-sm text-gray-400">Current Level</p>
            </div>
          </div>
        </div>

        {/* Getting Started */}
        <div className="glass-panel p-8 rounded-2xl border border-white/10 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Brain className="text-purple-400" /> Ready to Start?
          </h2>
          <p className="text-gray-300 mb-6">
            Jump into the Quiz Arena to test your Data Engineering knowledge! Each correct answer earns you XP and helps you climb the leaderboard.
          </p>
          <div className="flex gap-4">
            <Link href="/quiz" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 flex items-center gap-2">
              <Brain size={20} />
              Take a Quiz
            </Link>
            <Link href="/quiz/leaderboard" className="glass-panel px-8 py-3 rounded-lg hover:scale-105 transition-transform flex items-center gap-2 border border-white/20">
              <Trophy size={20} className="text-yellow-400" />
              View Leaderboard
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
