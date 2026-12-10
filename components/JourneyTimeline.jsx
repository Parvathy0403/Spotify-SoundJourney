import { motion } from 'framer-motion';
import { Clock, Disc3, NotebookPen, Play } from 'lucide-react';
import { formatDuration, formatDurationHuman } from '../utils/formatters';

export default function JourneyTimeline({
  stages = [],
  activeSongId,
  onPlayFromSong,
}) {
  if (!stages.length) {
    return (
      <div className="glass-card p-8 text-center text-slate-400">
        No stages configured for this journey yet.
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Desktop connected horizontal timeline rail */}
      <div className="hidden lg:block absolute top-8 left-8 right-8 h-0.5 bg-gradient-to-r from-violet-500 via-sky-400 to-purple-500 opacity-40 pointer-events-none" />

      {/* Mobile vertical timeline rail */}
      <div className="lg:hidden absolute top-6 bottom-6 left-6 w-0.5 bg-gradient-to-b from-violet-500 via-sky-400 to-purple-500 opacity-40 pointer-events-none" />

      <div className="flex flex-col lg:flex-row gap-6 lg:overflow-x-auto pb-4">
        {stages.map((stage, idx) => (
          <motion.div
            key={stage._id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="relative pl-14 lg:pl-0 lg:min-w-[320px] lg:flex-1"
          >
            {/* Timeline Node */}
            <div className="absolute left-2 top-3 lg:static lg:mb-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-600 to-sky-500 border-4 border-[#07080F] shadow-glow flex items-center justify-center text-xs font-display font-bold text-white z-10">
                {idx + 1}
              </div>
              <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400">
                <Clock className="w-3.5 h-3.5 text-lavender" />
                <span>{formatDurationHuman(stage.stageDuration || 0)}</span>
              </div>
            </div>

            {/* Stage Card */}
            <div className="glass-card p-5 border border-white/12 h-full flex flex-col">
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-white/10">
                <div>
                  <h3 className="font-display font-bold text-base text-white">
                    {stage.stageName}
                  </h3>
                  {stage.stageDescription && (
                    <p className="text-xs text-slate-400 mt-1">{stage.stageDescription}</p>
                  )}
                </div>
                <span className="lg:hidden text-[11px] text-lavender font-semibold shrink-0">
                  {formatDurationHuman(stage.stageDuration || 0)}
                </span>
              </div>

              <div className="mt-4 space-y-2.5 flex-1">
                {(stage.songs || []).length === 0 ? (
                  <p className="text-xs text-slate-500 italic py-4 text-center">
                    No tracks in this stage
                  </p>
                ) : (
                  stage.songs.map((song) => {
                    const isActive = activeSongId && String(activeSongId) === String(song._id);
                    return (
                      <div
                        key={song._id}
                        className={`group flex items-center gap-3 p-2.5 rounded-xl border transition-all ${
                          isActive
                            ? 'bg-violet-600/20 border-violet-400/50 shadow-glow'
                            : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/10'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onPlayFromSong(song, stage.stageName)}
                          className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-white/10"
                          aria-label={`Play ${song.title}`}
                        >
                          <img
                            src={song.artwork}
                            alt={song.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            {isActive ? (
                              <Disc3 className="w-4 h-4 text-lavender animate-spin" />
                            ) : (
                              <Play className="w-4 h-4 text-white fill-white" />
                            )}
                          </div>
                        </button>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-semibold text-white truncate">
                              {song.title}
                            </p>
                            {(song.notesCount || 0) > 0 && (
                              <span
                                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] bg-violet-500/20 text-lavender"
                                title={song.notes?.[0]?.note || 'Has personal note'}
                              >
                                <NotebookPen className="w-2.5 h-2.5" />
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-400 truncate">{song.artist}</p>
                        </div>

                        <span className="text-xs text-slate-400 tabular-nums shrink-0">
                          {formatDuration(song.duration)}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
