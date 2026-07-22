import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative w-full mb-6"
    >
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-[var(--text-secondary)]" />
      </div>
      <input
        type="text"
        placeholder="Search by student name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full pl-10 pr-3 py-3 border border-[var(--border)] rounded-xl leading-5 bg-[var(--card)] text-[var(--foreground)] placeholder-[var(--text-secondary)] focus:outline-none focus:ring-1 focus:ring-white focus:border-white transition-all sm:text-sm"
      />
    </motion.div>
  );
}
