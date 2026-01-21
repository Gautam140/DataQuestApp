'use client';
import Link from 'next/link';
import { Sparkles, Zap, Trophy, Code, Brain, ArrowRight, Star, Rocket } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Sparkles className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
              DataQuest
            </span>
          </div>
          <div className="flex gap-4">
            <Link
              href="/login"
              className="glass-panel px-6 py-2 rounded-lg hover:scale-105 transition-transform"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-6 py-2 rounded-lg transition-all transform hover:scale-105"
            >
              Get Started
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-block mb-6">
              <span className="px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-300 text-sm font-semibold">
                🚀 AI-Powered Learning Platform
              </span>
            </div>
            
            <h1 className="text-7xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 animate-gradient">
                Master Databricks
              </span>
              <br />
              <span className="text-white">Through Practice</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Learn PySpark, Delta Lake, and Data Engineering with AI-generated quizzes and interactive code challenges. 
              Earn XP, climb the leaderboard, and become a Databricks expert.
            </p>

            <div className="flex gap-6 justify-center mb-16">
              <Link
                href="/register"
                className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-10 py-4 rounded-xl transition-all transform hover:scale-105 shadow-2xl shadow-purple-500/50 flex items-center gap-3 text-lg"
              >
                Start Your Quest
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
              </Link>
              <Link
                href="/login"
                className="glass-panel px-10 py-4 rounded-xl hover:scale-105 transition-transform font-bold text-lg border border-white/20"
              >
                Sign In
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:scale-105 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-12 transition-transform">
                <Brain className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">AI-Generated Quizzes</h3>
              <p className="text-gray-400">
                Take dynamic 10-question quizzes powered by Google Gemini AI. Learn with detailed explanations for every answer.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:scale-105 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-12 transition-transform">
                <Code className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Code Practice Arena</h3>
              <p className="text-gray-400">
                Write and run PySpark code with AI-powered evaluation. Get instant feedback and earn XP for correct solutions.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:scale-105 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-12 transition-transform">
                <Trophy className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Leaderboard & XP</h3>
              <p className="text-gray-400">
                Compete with others, earn XP from quizzes and code challenges, and climb the global leaderboard.
              </p>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-32 glass-panel p-12 rounded-3xl border border-white/10 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <h2 className="text-4xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
              Why DataQuest?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                  10
                </div>
                <p className="text-gray-400">Learning Stages</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">
                  AI
                </div>
                <p className="text-gray-400">Powered Content</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400 mb-2">
                  ∞
                </div>
                <p className="text-gray-400">Practice Questions</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-400 mb-2">
                  100%
                </div>
                <p className="text-gray-400">Free to Use</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-32 mb-20 animate-fade-in" style={{ animationDelay: '0.9s' }}>
            <div className="glass-panel p-16 rounded-3xl border-2 border-purple-500/30 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
              <Rocket className="w-20 h-20 text-purple-400 mx-auto mb-6 animate-bounce-slow" />
              <h2 className="text-5xl font-bold mb-6">Ready to Begin?</h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Join DataQuest today and start your journey to becoming a Databricks expert!
              </p>
              <Link
                href="/register"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-12 py-5 rounded-xl transition-all transform hover:scale-110 shadow-2xl shadow-purple-500/50 text-xl"
              >
                <Zap size={24} />
                Start Learning Now
                <ArrowRight size={24} />
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/10 py-8">
          <div className="max-w-6xl mx-auto px-6 text-center text-gray-400">
            <p>© 2026 DataQuest. Powered by Google Gemini AI.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
