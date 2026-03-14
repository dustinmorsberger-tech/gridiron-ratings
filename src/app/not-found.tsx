import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-8xl mb-4">🏟️</p>
      <h1 className="text-6xl font-black text-white mb-3" style={{fontFamily:"var(--font-display)"}}>GAME NOT FOUND</h1>
      <p className="text-slate-400 mb-8">That game doesn't exist or may have been removed.</p>
      <Link href="/" className="bg-gold-500 hover:bg-gold-400 text-pitch-950 font-bold px-6 py-3 rounded-lg transition-colors">Back to Home</Link>
    </div>
  );
}
