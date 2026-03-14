"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-pitch-950/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-gold-500 group-hover:bg-gold-400 transition-colors"><span className="text-sm font-black text-pitch-950">GR</span></div>
            <span className="text-xl tracking-widest text-white" style={{fontFamily:"var(--font-display)"}}>GRIDIRON RATINGS</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/" className={`text-sm font-medium transition-colors ${pathname === "/" ? "text-gold-400" : "text-slate-400 hover:text-white"}`}>Home</Link>
            <Link href="/games" className={`text-sm font-medium transition-colors ${pathname.startsWith("/games") ? "text-gold-400" : "text-slate-400 hover:text-white"}`}>All Games</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
