'use client';
import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';
import { useRouter } from 'next/navigation';
import { CheckCircle, XCircle, Lightbulb, Trophy, ArrowRight } from 'lucide-react';

export default function QuizTakePage({ params }) {
  const { id } = params;
  const router = useRouter();
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuiz();
  }, [id]);

  const fetchQuiz = async () => {
    try {
      const data = await api.getQuiz(id);
      setQuiz(data);
      setAnswers(new Array(data.questions.length).fill(null));
    } catch (err) {
      console.error('Failed to load quiz:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedAnswer;
    setAnswers(newAnswers);
    setSelectedAnswer(null);

    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      submitQuiz(newAnswers);
    }
  };

  const submitQuiz = async (finalAnswers) => {
    try {
      const result = await api.submitQuiz(id, finalAnswers);
      setResult(result);
      setShowResult(true);
    } catch (err) {
      console.error('Failed to submit quiz:', err);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-400">Loading quiz...</p>
    </div>
  );

  if (!quiz) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-red-400">Quiz not found</p>
    </div>
  );

  if (showResult && result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Results Header */}
          <div className="glass-panel p-8 rounded-2xl text-center mb-8 animate-fade-in-up">
            <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
              result.percentage >= 70 ? 'bg-gradient-to-br from-green-500 to-emerald-500' :
              result.percentage >= 50 ? 'bg-gradient-to-br from-yellow-500 to-orange-500' :
              'bg-gradient-to-br from-red-500 to-pink-500'
            } animate-bounce-slow`}>
              <Trophy className="text-white" size={48} />
            </div>
            <h1 className="text-4xl font-bold mb-2">Quiz Complete!</h1>
            <p className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
              {result.score}/{result.totalQuestions}
            </p>
            <p className="text-2xl text-gray-300 mb-2">{result.percentage}% Correct</p>
            <p className="text-emerald-400 font-semibold">+{result.xpEarned} XP Earned!</p>
          </div>

          {/* Detailed Feedback */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-4">Review Your Answers</h2>
            {result.feedback.map((item, index) => (
              <div key={index} className={`glass-panel p-6 rounded-xl border-l-4 ${
                item.isCorrect ? 'border-l-green-500' : 'border-l-red-500'
              } animate-fade-in`} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-start gap-4">
                  {item.isCorrect ? (
                    <CheckCircle className="text-green-400 flex-shrink-0 mt-1" size={24} />
                  ) : (
                    <XCircle className="text-red-400 flex-shrink-0 mt-1" size={24} />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-3">{item.question}</h3>
                    
                    <div className="space-y-2 mb-4">
                      {item.options.map((option, optIndex) => (
                        <div key={optIndex} className={`p-3 rounded-lg ${
                          optIndex === item.correctAnswer ? 'bg-green-500/20 border border-green-500/50' :
                          optIndex === item.userAnswer && !item.isCorrect ? 'bg-red-500/20 border border-red-500/50' :
                          'bg-slate-800/30'
                        }`}>
                          <div className="flex items-center gap-2">
                            {optIndex === item.correctAnswer && <CheckCircle size={16} className="text-green-400" />}
                            {optIndex === item.userAnswer && !item.isCorrect && <XCircle size={16} className="text-red-400" />}
                            <span>{option}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {!item.isCorrect && (
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 flex gap-3">
                        <Lightbulb className="text-blue-400 flex-shrink-0 mt-1" size={20} />
                        <div>
                          <p className="font-semibold text-blue-300 mb-1">Learning Point:</p>
                          <p className="text-gray-300 text-sm">{item.explanation}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-4 mt-8 justify-center">
            <button
              onClick={() => router.push('/quiz')}
              className="glass-panel px-8 py-3 rounded-lg hover:scale-105 transition-transform"
            >
              Back to Quizzes
            </button>
            <button
              onClick={() => router.push('/quiz/leaderboard')}
              className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 flex items-center gap-2"
            >
              <Trophy size={20} />
              View Leaderboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const options = JSON.parse(question.options);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 p-8">
      <div className="max-w-3xl mx-auto">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Question {currentQuestion + 1} of {quiz.questions.length}</span>
            <span>{Math.round(((currentQuestion + 1) / quiz.questions.length) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="glass-panel p-8 rounded-2xl mb-6 animate-fade-in-up">
          <h2 className="text-2xl font-bold mb-6">{question.question}</h2>
          
          <div className="space-y-3">
            {options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full text-left p-4 rounded-xl transition-all transform hover:scale-[1.02] ${
                  selectedAnswer === index
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 border-2 border-purple-400 shadow-lg shadow-purple-500/50'
                    : 'bg-slate-800/50 border-2 border-slate-700 hover:border-purple-500/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswer === index ? 'border-white bg-white' : 'border-gray-500'
                  }`}>
                    {selectedAnswer === index && (
                      <div className="w-3 h-3 rounded-full bg-purple-600" />
                    )}
                  </div>
                  <span className="flex-1">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => router.push('/quiz')}
            className="glass-panel px-6 py-3 rounded-lg hover:scale-105 transition-transform"
          >
            Exit Quiz
          </button>
          <button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {currentQuestion < quiz.questions.length - 1 ? 'Next Question' : 'Submit Quiz'}
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
