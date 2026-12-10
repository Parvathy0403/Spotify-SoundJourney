import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  Edit3,
  Eye,
  Layers,
  Music,
  Trash2,
} from 'lucide-react';
import {
  CATEGORY_BADGE_STYLES,
  formatDate,
  formatDurationHuman,
} from '../utils/formatters';

export default function JourneyCard({ journey, onView, onEdit, onDelete }) {
  const badgeClass =
    CATEGORY_BADGE_STYLES[journey.category] || CATEGORY_BADGE_STYLES.Custom;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card glass-card-hover overflow-hidden flex flex-col group"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={journey.coverImage}
          alt={journey.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E101B] via-[#0E101B]/30 to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-semibold border backdrop-blur-md ${badgeClass}`}
          >
            {journey.category}
          </span>
        </div>
        {journey.mood && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/50 text-slate-200 border border-white/15 backdrop-blur-md">
            {journey.mood}
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-display font-bold text-white line-clamp-1">
          {journey.title}
        </h3>
        <p className="mt-1.5 text-sm text-slate-400 line-clamp-2 flex-1">
          {journey.description}
        </p>

        <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-2.5 text-xs text-slate-300">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-violet-400" />
            <span>{journey.stageCount ?? 0} Stages</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Music className="w-3.5 h-3.5 text-sky-400" />
            <span>{journey.songCount ?? 0} Songs</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-lavender" />
            <span>{formatDurationHuman(journey.totalDuration || 0)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>{formatDate(journey.createdAt)}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onView(journey)}
            className="flex-1 btn-secondary py-2 px-3 text-xs"
          >
            <Eye className="w-3.5 h-3.5 text-sky-400" />
            View
          </button>
          <button
            type="button"
            onClick={() => onEdit(journey)}
            className="flex-1 btn-secondary py-2 px-3 text-xs"
          >
            <Edit3 className="w-3.5 h-3.5 text-lavender" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(journey)}
            className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 transition-colors"
            aria-label={`Delete ${journey.title}`}
            title="Delete Journey"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
