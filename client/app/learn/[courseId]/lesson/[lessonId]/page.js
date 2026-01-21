'use client';
import { useEffect, useState } from 'react';
import { api } from '../../../../../lib/api';
import Link from 'next/link';
import ExerciseInterface from '../../../../../components/ExerciseInterface';

export default function LessonPage({ params }) {
  const { courseId, lessonId } = params;
  const [lesson, setLesson] = useState(null);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        // Try fetching real lesson
        const data = await api.getLesson(lessonId);
        setLesson(data);
      } catch (err) {
        // Fallback mock if backend empty
        setLesson({
            id: lessonId,
            title: "DataFrames 101",
            content: "DataFrames are the core abstraction in PySpark. They are distributed collections of data organized into named columns.",
            exercises: [
                { id: 'ex1', prompt: "Create a DataFrame with columns 'name' and 'age' using the data [('Alice', 25), ('Bob', 30)].", starterCode: "from pyspark.sql import SparkSession\nspark = SparkSession.builder.getOrCreate()\n\n# Your code here" }
            ]
        });
      }
    };
    fetchLesson();
  }, [lessonId]);

  if (!lesson) return <div className="p-10 text-center">Summoning Lesson...</div>;

  return (
    <div className="h-screen flex flex-col bg-deep-space overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center px-6 justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link href={`/learn/${courseId}`} className="text-gray-500 hover:text-white transition-colors">
            Exit
          </Link>
          <div className="h-4 w-[1px] bg-slate-700"></div>
          <h1 className="font-semibold text-gray-200">{lesson.title}</h1>
        </div>
        <div className="flex gap-2">
             <div className="px-3 py-1 rounded-full bg-blue-900/30 text-blue-400 text-xs border border-blue-800">
               XP: 50 Possible
             </div>
        </div>
      </header>
      
      {/* Content Split */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Content */}
        <div className="w-1/3 border-r border-slate-800 overflow-y-auto p-6 bg-slate-900/20">
          <div className="prose prose-invert max-w-none">
             <h3>Theory</h3>
             <p>{lesson.content}</p>
             <div className="mt-8 p-4 bg-blue-900/10 border border-blue-900/30 rounded-lg text-sm text-blue-200">
               <strong>Tip:</strong> Remember that transformations are lazy!
             </div>
          </div>
        </div>

        {/* Right: Exercise */}
        <div className="flex-1 bg-slate-950 p-4">
           <ExerciseInterface 
             lessonId={lessonId} 
             initialExercise={lesson.exercises?.[0]} 
           />
        </div>
      </div>
    </div>
  );
}
