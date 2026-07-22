'use client';

import { useState, useEffect, useMemo } from 'react';
import { Student } from '../types/student';
import StudentCard from './StudentCard';
import SemesterToggle from './SemesterToggle';
import SearchBar from './SearchBar';
import Stats from './Stats';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, RefreshCw } from 'lucide-react';

export default function Leaderboard() {
  const [semester, setSemester] = useState<number>(1);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const fetchLeaderboard = async (sem: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/leaderboard?semester=${sem}`);
      if (!res.ok) throw new Error('Failed to fetch stats');
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setStudents(data.students);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard(semester);
  }, [semester]);

  const filteredStudents = useMemo(() => {
    return students.filter(student => 
      student.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [students, searchQuery]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <p className="text-sm text-[var(--text-secondary)] mb-4">Made with <span className="text-red-500 mx-1">❤</span> by <a href="https://www.linkedin.com/in/isha-sinha-4b9bb22b0" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline underline-offset-4 decoration-[var(--border)] hover:decoration-white">Isha Karna</a></p>
        <h1 className="text-4xl md:text-5xl font-black mb-2 tracking-tight bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
          IT Batch Leaderboard (2023-2026) Ranchi Women's College
        </h1>
        <p className="text-[var(--text-secondary)] font-medium">
          {loading ? 'Crunching numbers...' : `${students.length} Students Ranked`}
        </p>
      </motion.div>

      <SemesterToggle semester={semester} setSemester={setSemester} />
      
      {!loading && !error && <Stats students={students} />}
      {!loading && !error && students.length > 0 && (
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      )}

      <div className="relative min-h-[400px]">
        {error && (
          <div className="flex flex-col items-center justify-center p-12 text-center bg-red-950/20 border border-red-900/50 rounded-2xl">
            <p className="text-red-400 mb-4">{error}</p>
            <button 
              onClick={() => fetchLeaderboard(semester)}
              className="flex items-center px-4 py-2 bg-red-900/50 hover:bg-red-800/60 text-red-200 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col space-y-3 pt-4">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="h-20 w-full bg-[var(--card)] border border-[var(--border)] rounded-xl relative overflow-hidden"
              >
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              </motion.div>
            ))}
          </div>
        )}

        {!loading && !error && (
          <motion.div 
            layout 
            className="flex flex-col space-y-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student, index) => (
                  <motion.div
                    key={student.rollNo}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2, delay: Math.min(index * 0.05, 0.5) }}
                  >
                    <StudentCard 
                      student={student} 
                      rank={students.findIndex(s => s.rollNo === student.rollNo) + 1} 
                    />
                  </motion.div>
                ))
              ) : (
                students.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 text-[var(--text-secondary)]"
                  >
                    No students found matching "{searchQuery}"
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
