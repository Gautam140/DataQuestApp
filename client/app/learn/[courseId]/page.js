'use client';
import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import Link from 'next/link';
import { ChevronRight, PlayCircle, Lock } from 'lucide-react';

export default function CoursePage({ params }) {
  const { courseId } = params;
  const [course, setCourse] = useState(null);

  useEffect(() => {
    // In a real app, we'd fetch by ID or slug. 
    // Since our backend returns all courses, we might need a specific endpoint or just find it.
    // For now, let's assume we can fetch all and find it, or implement getCourse(id).
    // Let's implement a direct fetch for simplicity in the mockup if backend supported it, 
    // but we only made getCourses. Let's patch that thought or just use getCourses for now.
    
    // Actually, I'll mock the course data if fetch fails to keep UI robust for the user
    const fetchCourse = async () => {
      try {
        const courses = await api.getCourses();
        const found = courses.find(c => c.id === courseId || c.slug === courseId);
        if (found) {
           setCourse(found);
        } else {
             // Mock data if DB is empty
             setCourse({
                 title: "Databricks Fundamentals",
                 description: "Master the basics of the Lakehouse Platform.",
                 modules: [
                     { id: 'm1', title: 'Introduction to Lakehouse', lessons: [
                         { id: 'l1', title: 'What is a Lakehouse?', type: 'video' },
                         { id: 'l2', title: 'First Steps in Notebooks', type: 'exercise' }
                     ]},
                     { id: 'm2', title: 'PySpark Basics', lessons: [
                         { id: 'l3', title: 'DataFrames 101', type: 'exercise' },
                         { id: 'l4', title: 'Transformations', type: 'exercise' }
                     ]}
                 ]
             });
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchCourse();
  }, [courseId]);

  if (!course) return <div className="p-10 text-center">Loading Grimoire...</div>;

  return (
    <div className="min-h-screen bg-deep-space p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/dashboard" className="text-sm text-gray-500 hover:text-white mb-6 block">&larr; Back to Map</Link>
        
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-4">{course.title}</h1>
          <p className="text-gray-400 text-lg">{course.description}</p>
        </div>

        <div className="space-y-6">
          {course.modules?.map((module, i) => (
            <div key={module.id} className="glass-panel rounded-xl overflow-hidden border border-slate-700">
              <div className="bg-slate-800/50 p-4 border-b border-slate-700">
                <h3 className="font-semibold text-lg text-blue-200">Module {i + 1}: {module.title}</h3>
              </div>
              <div className="divide-y divide-slate-700/50">
                {module.lessons?.map((lesson, j) => (
                  <Link 
                    key={lesson.id} 
                    href={`/learn/${courseId}/lesson/${lesson.id}`}
                    className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-gray-400 font-mono text-xs">
                        {j + 1}
                      </div>
                      <span className="text-gray-300 group-hover:text-white transition-colors">{lesson.title}</span>
                    </div>
                    {/* Placeholder for status */}
                    <PlayCircle className="text-gray-600 group-hover:text-emerald-400 transition-colors" size={20} />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
