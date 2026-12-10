import { Link } from 'react-router-dom';
import { Disc3, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07080F]/90 backdrop-blur-lg mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-sky-500 flex items-center justify-center shadow-glow">
              <Disc3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-lg text-white">
                  Spotify SoundJourney
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-violet-500/20 text-lavender border border-violet-400/30">
                  <Sparkles className="w-3 h-3" /> Interactive Studio
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Your Music. Your Story. Your Journey. Organize soundtracks by stage and memory.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/dashboard" className="hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link to="/create" className="hover:text-white transition-colors">
              Create Journey
            </Link>
            <Link to="/notes" className="hover:text-white transition-colors">
              Music Notes
            </Link>
            <Link to="/comparison" className="hover:text-white transition-colors">
              Evolution
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Spotify SoundJourney. Crafted for visual music storytelling.</p>
          <p>Interactive Listening Stages • Personal Music Memories • Real-Time Timeline Playback</p>
        </div>
      </div>
    </footer>
  );
}
