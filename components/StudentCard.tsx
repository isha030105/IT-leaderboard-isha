import { Student } from '../types/student';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

interface StudentCardProps {
  student: Student;
  rank: number;
}

export default function StudentCard({ student, rank }: StudentCardProps) {
  const getMedal = (rank: number) => {
    switch (rank) {
      case 1:
        return <span className="text-2xl" title="Gold">🥇</span>;
      case 2:
        return <span className="text-2xl" title="Silver">🥈</span>;
      case 3:
        return <span className="text-2xl" title="Bronze">🥉</span>;
      default:
        return <span className="text-xl font-mono text-[var(--text-secondary)] w-8 text-center block">#{rank}</span>;
    }
  };

  const isHighlighted = student.cgpa >= 9.0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`group flex items-center justify-between p-4 mb-3 rounded-xl border bg-[var(--card)] hover:bg-[#1a1a1a] transition-all transform hover:-translate-y-1 hover:shadow-lg ${
        isHighlighted ? 'border-yellow-900/50 shadow-[0_0_15px_rgba(161,98,7,0.1)]' : 'border-[var(--border)]'
      }`}
    >
      <div className="flex items-center space-x-4">
        <div className="flex items-center justify-center w-10 h-10">
          {getMedal(rank)}
        </div>
        
        <div className="flex flex-col">
          <span className="font-semibold text-[var(--foreground)] text-lg capitalize">{student.name.toLowerCase()}</span>
          <span className="text-xs text-[var(--text-secondary)] font-mono">{student.rollNo}</span>
        </div>
      </div>
      
      <div className="flex flex-col items-end">
        <div className="flex items-center space-x-1">
          <span className="text-xs text-[var(--text-secondary)] uppercase">CGPA</span>
          <span className={`font-bold text-xl ${
            rank === 1 ? 'text-yellow-400' :
            rank === 2 ? 'text-gray-300' :
            rank === 3 ? 'text-amber-600' :
            isHighlighted ? 'text-yellow-500' :
            'text-[var(--foreground)]'
          }`}>{student.cgpa.toFixed(2)}</span>
        </div>
      </div>
    </motion.div>
  );
}
