import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Compass,
  Disc3,
  LayoutDashboard,
  Menu,
  NotebookPen,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Compass },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/notes', label: 'Music Notes', icon: NotebookPen },
  { to: '/comparison', label: 'Evolution', icon: Sparkles },
];

export default function Navbar({ onToggleSidebar, showSidebarToggle = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07080F]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {showSidebarToggle && (
            <button
              type="button"
              onClick={onToggleSidebar}
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white"
              aria-label="Toggle workspace sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-sky-500 flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
              <Disc3 className="w-5 h-5 text-white animate-[spin_10s_linear_infinite]" />
            </div>
            <div className="leading-tight">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white">
                Sound<span className="text-lavender">Journey</span>
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-widest text-slate-400">
                Spotify Experience
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-1.5">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-violet-500/20 text-lavender border border-violet-400/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link to="/create" className="btn-primary py-2 px-4 text-xs sm:text-sm">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Create Journey</span>
            <span className="sm:hidden">Create</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B0D18]/95 px-4 py-3 space-y-1.5">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  isActive
                    ? 'bg-violet-500/20 text-lavender border border-violet-400/30'
                    : 'text-slate-300 hover:bg-white/5'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
