import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Disc3, Plus, Search, X } from 'lucide-react';
import { SAMPLE_SONG_LIBRARY } from '../data/sampleSongs';
import { formatDuration, parseTimeToSeconds } from '../utils/formatters';

export default function SongSelectionModal({
  isOpen,
  stageName,
  initialSong = null,
  onClose,
  onSubmitSong,
}) {
  const [tab, setTab] = useState(initialSong ? 'custom' : 'library');
  const [query, setQuery] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    artist: '',
    album: '',
    artwork: '',
    durationInput: '3:30',
    audioUrl: '',
  });

  useEffect(() => {
    if (initialSong) {
      setTab('custom');
      setForm({
        title: initialSong.title || '',
        artist: initialSong.artist || '',
        album: initialSong.album || '',
        artwork: initialSong.artwork || '',
        durationInput: formatDuration(initialSong.duration || 210),
        audioUrl: initialSong.audioUrl || '',
      });
    } else {
      setTab('library');
      setForm({
        title: '',
        artist: '',
        album: '',
        artwork: '',
        durationInput: '3:30',
        audioUrl: '',
      });
    }
    setError('');
    setQuery('');
  }, [initialSong, isOpen]);

  const filteredLibrary = SAMPLE_SONG_LIBRARY.filter((s) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      s.title.toLowerCase().includes(q) ||
      s.artist.toLowerCase().includes(q) ||
      s.album.toLowerCase().includes(q)
    );
  });

  const handleSelectLibrarySong = async (song) => {
    setSubmitting(true);
    setError('');
    try {
      await onSubmitSong({
        title: song.title,
        artist: song.artist,
        album: song.album,
        artwork: song.artwork,
        duration: song.duration,
        audioUrl: '',
      });
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCustomSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title.trim() || !form.artist.trim()) {
      setError('Song title and artist name are required.');
      return;
    }

    const durationSeconds = parseTimeToSeconds(form.durationInput);
    if (!durationSeconds || durationSeconds <= 0) {
      setError('Enter duration as mm:ss (e.g., 3:45) or seconds (e.g., 225).');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitSong({
        title: form.title.trim(),
        artist: form.artist.trim(),
        album: form.album.trim() || 'Single',
        artwork:
          form.artwork.trim() ||
          'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=500&q=80',
        duration: durationSeconds,
        audioUrl: form.audioUrl.trim(),
      });
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            className="relative w-full max-w-2xl max-h-[88vh] flex flex-col glass-panel rounded-2xl border border-white/15 overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-display font-bold text-white">
                  {initialSong ? 'Edit Song Details' : `Add Song to ${stageName || 'Stage'}`}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Choose from our curated library or enter custom track metadata
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!initialSong && (
              <div className="px-6 pt-4 flex gap-2 border-b border-white/10 pb-3">
                <button
                  type="button"
                  onClick={() => setTab('library')}
                  className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    tab === 'library'
                      ? 'bg-violet-600 text-white'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Music Library ({SAMPLE_SONG_LIBRARY.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('custom')}
                  className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    tab === 'custom'
                      ? 'bg-violet-600 text-white'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Custom Track
                </button>
              </div>
            )}

            <div className="p-6 overflow-y-auto flex-1">
              {error && (
                <div className="mb-4 px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 text-sm text-rose-300">
                  {error}
                </div>
              )}

              {tab === 'library' && !initialSong ? (
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Filter sample songs by title, artist, or album..."
                      className="input-dark pl-10 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[48vh] overflow-y-auto pr-1">
                    {filteredLibrary.map((song) => (
                      <button
                        key={song.id}
                        type="button"
                        disabled={submitting}
                        onClick={() => handleSelectLibrarySong(song)}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] hover:bg-violet-500/15 border border-white/10 hover:border-violet-400/40 text-left transition-all group"
                      >
                        <img
                          src={song.artwork}
                          alt={song.title}
                          className="w-12 h-12 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-white truncate">{song.title}</p>
                          <p className="text-xs text-slate-400 truncate">
                            {song.artist} • {song.album}
                          </p>
                          <p className="text-[11px] text-lavender mt-0.5">
                            {formatDuration(song.duration)}
                          </p>
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-violet-600/20 text-lavender flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white transition-colors shrink-0">
                          <Plus className="w-4 h-4" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCustomSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Song Title *
                      </label>
                      <input
                        type="text"
                        value={form.title}
                        onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                        placeholder="e.g., Starlight"
                        className="input-dark text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Artist Name *
                      </label>
                      <input
                        type="text"
                        value={form.artist}
                        onChange={(e) => setForm((f) => ({ ...f, artist: e.target.value }))}
                        placeholder="e.g., Muse"
                        className="input-dark text-sm"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Album Name
                      </label>
                      <input
                        type="text"
                        value={form.album}
                        onChange={(e) => setForm((f) => ({ ...f, album: e.target.value }))}
                        placeholder="e.g., Black Holes and Revelations"
                        className="input-dark text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Duration (mm:ss or seconds) *
                      </label>
                      <input
                        type="text"
                        value={form.durationInput}
                        onChange={(e) => setForm((f) => ({ ...f, durationInput: e.target.value }))}
                        placeholder="3:45"
                        className="input-dark text-sm"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Album Artwork URL
                    </label>
                    <input
                      type="url"
                      value={form.artwork}
                      onChange={(e) => setForm((f) => ({ ...f, artwork: e.target.value }))}
                      placeholder="https://images.unsplash.com/..."
                      className="input-dark text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Sample Audio URL (optional)
                    </label>
                    <input
                      type="url"
                      value={form.audioUrl}
                      onChange={(e) => setForm((f) => ({ ...f, audioUrl: e.target.value }))}
                      placeholder="Direct MP3/audio stream URL (optional)"
                      className="input-dark text-sm"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button type="button" onClick={onClose} className="btn-secondary">
                      Cancel
                    </button>
                    <button type="submit" disabled={submitting} className="btn-primary">
                      {submitting ? (
                        <Disc3 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Check className="w-4 h-4" />
                      )}
                      {initialSong ? 'Save Changes' : 'Add Song'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
