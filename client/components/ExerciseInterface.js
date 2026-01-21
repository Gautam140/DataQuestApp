'use client';
import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { Play, CheckCircle, AlertCircle, RefreshCw, Wand2 } from 'lucide-react';

export default function ExerciseInterface({ lessonId, initialExercise }) {
  const [exercise, setExercise] = useState(initialExercise);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [status, setStatus] = useState('idle'); // idle, running, success, error
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (exercise) {
      setCode(exercise.starterCode || '');
    }
  }, [exercise]);

  const handleGenerateValues = async () => {
    setLoading(true);
    try {
      const newExercise = await api.generateExercise('PySpark Dataframes', 'Medium');
      setExercise(newExercise);
      setCode(newExercise.starterCode);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setStatus('running');
    try {
      // Simulation of running code
      await new Promise(r => setTimeout(r, 1000));
      
      const res = await api.submitExercise(exercise?.id, code);
      setStatus('success');
      setOutput(res.message);
    } catch (err) {
      setStatus('error');
      setOutput(err.message);
    }
  };

  if (!exercise && !loading) {
    return (
      <div className="text-center p-8 border border-dashed border-slate-700 rounded-xl">
        <p className="mb-4 text-gray-400">No exercise loaded.</p>
        <button 
          onClick={handleGenerateValues}
          className="flex items-center gap-2 mx-auto bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Wand2 size={16} /> Summon AI Dungeon Master
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Exercise Prompt */}
      <div className="glass-panel p-6 rounded-xl border-l-4 border-l-purple-500">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-purple-300">Quest Challenge</h3>
          <button onClick={handleGenerateValues} className="text-xs text-gray-500 hover:text-white flex items-center gap-1">
             <RefreshCw size={12} /> Regenerate
          </button>
        </div>
        <p className="text-gray-300 whitespace-pre-wrap">{loading ? 'The Dungeon Master is crafting a challenge...' : exercise.prompt}</p>
      </div>

      {/* Code Editor Area */}
      <div className="flex-1 bg-slate-900 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
        <div className="bg-slate-800 px-4 py-2 border-b border-slate-700 flex justify-between items-center">
          <span className="text-xs font-mono text-gray-400">solution.py</span>
          <button 
            onClick={handleSubmit}
            disabled={status === 'running' || loading}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3 py-1.5 rounded transition-colors disabled:opacity-50"
          >
            {status === 'running' ? <RefreshCw className="animate-spin" size={14} /> : <Play size={14} />}
            Run Spell
          </button>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="flex-1 w-full bg-[#0d1117] text-gray-300 font-mono p-4 resize-none focus:outline-none"
          spellCheck="false"
          placeholder="# Write your magic code here..."
        />
      </div>

      {/* Output Console */}
      <div className={`rounded-xl border p-4 font-mono text-sm min-h-[100px] ${
        status === 'error' ? 'bg-red-900/20 border-red-900 text-red-200' : 
        status === 'success' ? 'bg-emerald-900/20 border-emerald-900 text-emerald-200' : 
        'bg-black/30 border-slate-800 text-gray-400'
      }`}>
        <div className="flex items-center gap-2 mb-2 opacity-50 border-b border-white/5 pb-1">
           <span className="text-xs uppercase">Terminal Output</span>
        </div>
        {output || 'Waiting for execution...'}
      </div>
    </div>
  );
}
