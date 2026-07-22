import Leaderboard from '../components/Leaderboard';

export const metadata = {
  title: 'IT Batch Leaderboard | Ranchi University',
  description: 'Leaderboard showing the CGPA rankings for the Ranchi University IT Batch students. Features live search, stats, and a modern dark theme.',
};

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] selection:bg-neutral-800 selection:text-white relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="flex-grow z-10">
        <Leaderboard />
      </div>
      <footer className="w-full text-center py-6 text-[var(--text-secondary)] text-sm z-10 border-t border-[var(--border)] mt-auto bg-[var(--background)]/80 backdrop-blur">
        Made with <span className="text-red-500 mx-1">❤</span> by <a href="https://www.linkedin.com/in/isha-sinha-4b9bb22b0" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline underline-offset-4 decoration-[var(--border)] hover:decoration-white">Isha Karna</a>
      </footer>
    </main>
  );
}
