import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import LiveScoreProvider from "@/components/LiveScoreProvider";
export const metadata: Metadata = {
  title: "Gridiron Ratings — Rate Every Game",
  description: "The fan-powered sports game rating platform.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-pitch-950 text-slate-200 antialiased">
        <div className="relative z-10">
          <Navbar />
          <LiveScoreProvider>
            <main>{children}</main>
          </LiveScoreProvider>
          <footer className="mt-24 border-t border-white/5 py-10 text-center text-sm text-slate-600">
            <p style={{fontFamily:"var(--font-display)"}}>GRIDIRON RATINGS</p>
            <p className="mt-1">Fan-powered · Every game · Every sport</p>
          </footer>
        </div>
        <div className="pointer-events-none fixed inset-0 bg-grid-pattern bg-grid opacity-100 z-0" />
      </body>
    </html>
  );
}
