import { Student } from '../types/student';
import { motion } from 'framer-motion';

export default function Stats({ students }: { students: Student[] }) {
  if (!students.length) return null;

  const highest = Math.max(...students.map(s => s.cgpa));
  const lowest = Math.min(...students.map(s => s.cgpa));
  const sum = students.reduce((acc, s) => acc + s.cgpa, 0);
  const average = (sum / students.length).toFixed(2);

  const stats = [
    { label: 'Highest', value: highest.toFixed(2), highlight: 'text-yellow-400' },
    { label: 'Average', value: average, highlight: 'text-blue-400' },
    { label: 'Lowest', value: lowest.toFixed(2), highlight: 'text-red-400' },
    { label: 'Students', value: students.length, highlight: 'text-green-400' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
    >
      {stats.map((stat, i) => (
        <div key={i} className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 flex flex-col items-center justify-center shadow-lg transition-transform hover:scale-105">
          <span className="text-[var(--text-secondary)] text-sm mb-1 uppercase tracking-wider">{stat.label}</span>
          <span className={`text-2xl font-bold ${stat.highlight}`}>{stat.value}</span>
        </div>
      ))}
    </motion.div>
  );
}
