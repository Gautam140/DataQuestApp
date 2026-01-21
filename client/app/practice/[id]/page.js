'use client';
import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';
import { useRouter } from 'next/navigation';
import { Play, CheckCircle, XCircle, Lightbulb, Trophy, Code, Zap } from 'lucide-react';

export default function ChallengePage({ params }) {
  const { id } = params;
  const router = useRouter();
  const [challenge, setChallenge] = useState(null);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState('idle'); // idle, running, passed, failed
  const [xpEarned, setXpEarned] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChallenge();
  }, [id]);

  const fetchChallenge = async () => {
    try {
      const data = await api.getCodeChallenge(id);
      setChallenge(data);
      setCode(data.starterCode);
    } catch (err) {
      console.error('Failed to load challenge:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setStatus('running');
    setOutput('');
    setFeedback('');
    
    try {
      const result = await api.submitCode(id, code);
      
      setOutput(result.output);
      setFeedback(result.feedback);
      setStatus(result.isPassed ? 'passed' : 'failed');
      setXpEarned(result.xpEarned);
    } catch (err) {
      setStatus('failed');
      setOutput('Error submitting code');
      setFeedback(err.message);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-400">Loading challenge...</p>
    </div>
  );

  if (!challenge) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-red-400">Challenge not found</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <div>
            <button
              onClick={() => router.push('/practice')}
              className="text-sm text-gray-500 hover:text-white mb-2 block"
            >
              ← Back to Challenges
            </button>
            <h1 className="text-3xl font-bold">{challenge.title}</h1>
            <div className="flex gap-3 mt-2">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                challenge.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                challenge.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                {challenge.difficulty}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-400 flex items-center gap-1">
                <Zap size={12} />
                {challenge.xpReward} XP
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Instructions */}
          <div className="space-y-6">
            <div className="glass-panel p-6 rounded-2xl">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Code className="text-cyan-400" />
                Challenge Description
              </h2>
              <p className="text-gray-300 whitespace-pre-wrap">{challenge.description}</p>
            </div>

            <div className="glass-panel p-6 rounded-2xl">
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <Trophy className="text-yellow-400" size={20} />
                Expected Output
              </h3>
              <pre className="bg-slate-900 p-4 rounded-lg text-sm text-gray-300 overflow-x-auto">
                {challenge.expectedOutput}
              </pre>
            </div>

            {challenge.hints && (
              <div className="glass-panel p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20">
                <h3 className="font-bold mb-2 flex items-center gap-2 text-blue-300">
                  <Lightbulb className="text-blue-400" size={20} />
                  Hints
                </h3>
                <p className="text-gray-300 text-sm">{challenge.hints}</p>
              </div>
            )}

            {/* Result Display */}
            {status !== 'idle' && (
              <div className={`glass-panel p-6 rounded-2xl border-l-4 ${
                status === 'passed' ? 'border-l-green-500 bg-green-500/5' :
                status === 'failed' ? 'border-l-red-500 bg-red-500/5' :
                'border-l-yellow-500 bg-yellow-500/5'
              } animate-fade-in`}>
                <div className="flex items-start gap-3 mb-4">
                  {status === 'passed' ? (
                    <CheckCircle className="text-green-400 flex-shrink-0" size={24} />
                  ) : status === 'failed' ? (
                    <XCircle className="text-red-400 flex-shrink-0" size={24} />
                  ) : (
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-yellow-400"></div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">
                      {status === 'passed' ? '✅ Challenge Passed!' :
                       status === 'failed' ? '❌ Try Again' :
                       '⏳ Evaluating...'}
                    </h3>
                    {status === 'passed' && (
                      <p className="text-green-300 font-semibold mb-2">
                        +{xpEarned} XP Earned! 🎉
                      </p>
                    )}
                    <div className="bg-slate-900 p-4 rounded-lg mb-3">
                      <p className="text-xs text-gray-400 mb-1">Output:</p>
                      <pre className="text-sm text-gray-300 whitespace-pre-wrap">{output}</pre>
                    </div>
                    {feedback && (
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                        <p className="text-sm text-gray-300">{feedback}</p>
                      </div>
                    )}
                  </div>
                </div>
                {status === 'passed' && (
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => router.push('/practice')}
                      className="glass-panel px-6 py-2 rounded-lg hover:scale-105 transition-transform text-sm"
                    >
                      Back to Challenges
                    </button>
                    <button
                      onClick={() => router.push('/quiz/leaderboard')}
                      className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white font-bold py-2 px-6 rounded-lg transition-all transform hover:scale-105 text-sm flex items-center gap-2"
                    >
                      <Trophy size={16} />
                      View Leaderboard
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Code Editor */}
          <div className="glass-panel rounded-2xl overflow-hidden flex flex-col" style={{ height: '600px' }}>
            <div className="bg-slate-800/50 px-6 py-3 border-b border-white/10 flex justify-between items-center">
              <span className="text-sm font-mono text-gray-400">solution.py</span>
              <button
                onClick={handleSubmit}
                disabled={status === 'running'}
                className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold px-6 py-2 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 text-sm"
              >
                {status === 'running' ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Evaluating...
                  </>
                ) : (
                  <>
                    <Play size={16} />
                    Run Code
                  </>
                )}
              </button>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 w-full bg-[#0d1117] text-gray-300 font-mono text-sm p-6 resize-none focus:outline-none"
              spellCheck="false"
              placeholder="# Write your PySpark code here..."
              style={{ fontFamily: 'Monaco, Consolas, monospace' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
