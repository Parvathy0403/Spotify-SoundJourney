import { NavLink } from 'react-router-dom';
import {
  Compass,
  GitCompareArrows,
  LayoutDashboard,
  Music2,
  NotebookPen,
  PlusCircle,
  X,
} from 'lucide-react';

const LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/create', label: 'Create Journey', icon: PlusCircle },
  { to: '/notes', label: 'Music Notes', icon: NotebookPen },
  { to: '/comparison', label: 'Evolution View', icon: GitCompareArrows },
  { to: '/', label: 'Landing Showcase', icon: Compass },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 shrink-0 border-r border-white/10 bg-[#090B14]/95 backdrop-blur-xl p-4 flex flex-col justify-between transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-4 lg:hidden">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Workspace
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
            Studio Navigation
          </p>
          <nav className="space-y-1">
            {LINKS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600/25 to-sky-500/10 text-white border border-violet-400/30 shadow-glow'
                      : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`
                }
              >
                <Icon className="w-4 h-4 text-lavender" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-violet-600/15 via-purple-600/10 to-sky-500/10 border border-violet-400/20">
          <div className="flex items-center gap-2 text-lavender text-xs font-semibold">
            <Music2 className="w-4 h-4" />
            <span>Stage-Driven Audio</span>
          </div>
          <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
            Divide playlists into Beginning, Middle & Ending arcs and attach lasting song memories.
          </p>
        </div>
      </aside>
    </>
  );
}
