import { motion } from 'framer-motion';

interface SemesterToggleProps {
  semester: number;
  setSemester: (sem: number) => void;
}

export default function SemesterToggle({ semester, setSemester }: SemesterToggleProps) {
  return (
    <div className="flex justify-center space-x-1 mb-8 bg-[var(--border)] p-1 rounded-xl w-fit mx-auto sticky top-4 z-10 shadow-xl border border-[var(--border)] backdrop-blur-md bg-opacity-70">
      {[1, 2,3].map((sem) => (
        <button
          key={sem}
          onClick={() => setSemester(sem)}
          className={`relative px-6 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
            semester === sem ? 'text-black' : 'text-[var(--text-secondary)] hover:text-white'
          }`}
        >
          {semester === sem && (
            <motion.div
              layoutId="semStatus"
              className="absolute inset-0 bg-white rounded-lg shadow-sm"
              initial={false}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">Semester {sem}</span>
        </button>
      ))}
    </div>
  );
}
