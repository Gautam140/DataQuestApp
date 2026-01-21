'use client';
import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';
import Link from 'next/link';
import { Map, Lock, CheckCircle, Star, Sparkles, ArrowLeft, Brain } from 'lucide-react';

export default function RoadmapPage() {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const fetchRoadmap = async () => {
    try {
      const data = await api.getLearningRoadmap();
      setRoadmap(data);
    } catch (err) {
      console.error('Failed to load roadmap:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQuiz = async (stage) => {
    setGenerating(true);
    try {
      await api.seedQuiz();
      await fetchRoadmap();
    } catch (err) {
      console.error('Failed to generate quiz:', err);
      alert('Failed to load quiz: ' + err.message);
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-400">Loading roadmap...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard" className="text-sm text-gray-500 hover:text-white mb-4 flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
          <div className="flex items-center gap-4 mb-2">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center animate-bounce-slow">
              <Map className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                Learning Roadmap
              </h1>
              <p className="text-gray-400">Your path to Databricks mastery</p>
            </div>
          </div>
        </div>

        {/* XP Progress */}
        <div className="glass-panel p-6 rounded-2xl mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400">Your Progress</span>
            <span className="text-2xl font-bold text-purple-400">{roadmap?.userXP || 0} XP</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((roadmap?.userXP || 0) / 500 * 100, 100)}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">Complete quizzes to unlock new stages!</p>
        </div>

        {/* Roadmap Stages */}
        <div className="space-y-6">
          {roadmap?.stages?.map((stage, index) => (
            <div key={stage.stage} className="relative">
              {/* Connection Line */}
              {index < roadmap.stages.length - 1 && (
                <div className="absolute left-8 top-24 w-0.5 h-16 bg-gradient-to-b from-indigo-500/50 to-transparent" />
              )}

              <div className={`glass-panel p-6 rounded-2xl border-2 ${
                stage.isUnlocked ? 'border-indigo-500/50' : 'border-gray-700/30'
              } animate-fade-in`} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                    stage.isUnlocked 
                      ? 'bg-gradient-to-br from-indigo-500 to-purple-500' 
                      : 'bg-slate-800'
                  }`}>
                    {stage.isUnlocked ? (
                      <Star className="text-white" size={28} />
                    ) : (
                      <Lock className="text-gray-600" size={28} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-1">{stage.title}</h3>
                    {!stage.isUnlocked && (
                      <p className="text-sm text-yellow-400">
                        🔒 Requires {stage.requiredXP} XP (You have {roadmap.userXP})
                      </p>
                    )}
                  </div>
                </div>

                {/* Quizzes in this stage */}
                {stage.quizzes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {stage.quizzes.map(quiz => (
                      <Link
                        key={quiz.id}
                        href={stage.isUnlocked ? `/quiz/${quiz.id}` : '#'}
                        className={`p-4 rounded-xl border transition-all ${
                          !stage.isUnlocked 
                            ? 'bg-slate-800/30 border-gray-700/30 cursor-not-allowed opacity-50'
                            : quiz.isCompleted
                            ? 'bg-green-500/10 border-green-500/30 hover:scale-105'
                            : 'bg-slate-800/50 border-indigo-500/30 hover:scale-105 hover:border-indigo-500'
                        }`}
                        onClick={(e) => !stage.isUnlocked && e.preventDefault()}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold">{quiz.title}</h4>
                          {quiz.isCompleted && (
                            <CheckCircle className="text-green-400 flex-shrink-0" size={20} />
                          )}
                        </div>
                        <p className="text-sm text-gray-400 mb-2">{quiz.description}</p>
                        <div className="flex justify-between items-center text-xs text-gray-500">
                          <span>{quiz.questionCount} questions</span>
                          {quiz.isCompleted && (
                            <span className="text-green-400">
                              Score: {quiz.bestScore}/{quiz.totalQuestions}
                            </span>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 border-2 border-dashed border-gray-700 rounded-xl">
                    <Sparkles className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-400 mb-4">No quizzes in this stage yet</p>
                    {stage.isUnlocked && (
                      <button
                        onClick={() => handleGenerateQuiz(stage.stage)}
                        disabled={generating}
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-2 px-6 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 flex items-center gap-2 mx-auto"
                      >
                        <Brain size={16} />
                        {generating ? 'Loading...' : 'Load Quiz (10 Questions)'}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {(!roadmap?.stages || roadmap.stages.length === 0) && (
          <div className="glass-panel p-12 rounded-2xl text-center">
            <Map className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">No Roadmap Yet</h3>
            <p className="text-gray-400 mb-6">Generate your first quiz to start your learning journey!</p>
            <button
              onClick={() => handleGenerateQuiz(1)}
              disabled={generating}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 inline-flex items-center gap-2"
            >
              <Brain size={20} />
              {generating ? 'Loading Quiz...' : 'Load Stage 1: Databricks Fundamentals'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
