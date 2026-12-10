import { AnimatePresence, motion } from 'framer-motion';
import {
  Pause,
  Play,
  Radio,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { formatDuration } from '../utils/formatters';

export default function MusicPlayer() {
  const {
    queue,
    currentIndex,
    currentSong,
    hasRealAudio,
    isPlaying,
    progress,
    duration,
    volume,
    isMuted,
    isVisible,
    setVolume,
    setIsMuted,
    togglePlay,
    playNext,
    playPrev,
    seekTo,
    closePlayer,
  } = usePlayer();

  if (!isVisible || !currentSong) return null;

  const pct = duration > 0 ? Math.min(100, (progress / duration) * 100) : 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 90, opacity: 0 }}
        className="fixed bottom-0 inset-x-0 z-50 border-t border-white/15 bg-[#0A0C16]/95 backdrop-blur-2xl shadow-2xl"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
          {/* Song Metadata */}
          <div className="flex items-center gap-3 w-full sm:w-1/3 min-w-0">
            <img
              src={currentSong.artwork}
              alt={currentSong.title}
              className="w-12 h-12 rounded-xl object-cover border border-white/15 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-white truncate">{currentSong.title}</p>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 border ${
                    hasRealAudio
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                      : 'bg-sky-500/15 text-sky-300 border-sky-400/30'
                  }`}
                >
                  <Radio className="w-2.5 h-2.5" />
                  {hasRealAudio ? 'Audio' : 'Preview Mode'}
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate">
                {currentSong.artist}
                {currentSong.stageName ? ` • ${currentSong.stageName}` : ''}
              </p>
            </div>
          </div>

          {/* Playback Controls & Progress */}
          <div className="flex flex-col items-center gap-1.5 w-full sm:w-1/3">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={playPrev}
                className="text-slate-300 hover:text-white transition-colors p-1"
                aria-label="Previous track"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={togglePlay}
                className="w-9 h-9 rounded-full bg-gradient-to-r from-violet-600 to-sky-500 text-white flex items-center justify-center shadow-glow hover:scale-105 transition-transform"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={playNext}
                className="text-slate-300 hover:text-white transition-colors p-1"
                aria-label="Next track"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            <div className="w-full flex items-center gap-2.5 text-[11px] text-slate-400">
              <span className="w-9 text-right tabular-nums">{formatDuration(progress)}</span>
              <input
                type="range"
                min={0}
                max={duration}
                value={progress}
                onChange={(e) => seekTo(Number(e.target.value))}
                className="flex-1 h-1.5 rounded-full accent-violet-500 cursor-pointer bg-white/10"
                style={{
                  background: `linear-gradient(to right, #8b5cf6 ${pct}%, rgba(255,255,255,0.12) ${pct}%)`,
                }}
                aria-label="Playback progress"
              />
              <span className="w-9 tabular-nums">{formatDuration(duration)}</span>
            </div>
          </div>

          {/* Volume & Queue Info */}
          <div className="hidden sm:flex items-center justify-end gap-3 w-1/3">
            <span className="text-xs text-slate-400">
              Track {currentIndex + 1} / {queue.length}
            </span>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              className="text-slate-300 hover:text-white transition-colors"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>

            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setIsMuted(false);
                setVolume(Number(e.target.value));
              }}
              className="w-20 h-1.5 accent-sky-400 cursor-pointer"
              aria-label="Volume control"
            />

            <button
              type="button"
              onClick={closePlayer}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Close music player"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
