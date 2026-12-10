import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, NotebookPen, Save, Tag, X } from 'lucide-react';

export default function PersonalNoteModal({
  isOpen,
  song,
  journeyId,
  existingNote = null,
  onClose,
  onSave,
}) {
  const [note, setNote] = useState('');
  const [memory, setMemory] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState([]);
  const [memoryDate, setMemoryDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (existingNote) {
      setNote(existingNote.note || '');
      setMemory(existingNote.memory || '');
      setTags(existingNote.tags || []);
      setMemoryDate(
        existingNote.memoryDate
          ? new Date(existingNote.memoryDate).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0]
      );
    } else {
      setNote('');
      setMemory('');
      setTags([]);
      setMemoryDate(new Date().toISOString().split('T')[0]);
    }
    setTagInput('');
    setError('');
  }, [existingNote, isOpen]);

  const addTag = () => {
    const cleaned = tagInput.trim().replace(/^#/, '');
    if (!cleaned) return;
    if (!tags.some((t) => t.toLowerCase() === cleaned.toLowerCase())) {
      setTags((prev) => [...prev, cleaned]);
    }
    setTagInput('');
  };

  const removeTag = (tagToRemove) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!note.trim()) {
      setError('Please enter your personal note.');
      return;
    }

    const pendingTag = tagInput.trim().replace(/^#/, '');
    const finalTags =
      pendingTag && !tags.some((t) => t.toLowerCase() === pendingTag.toLowerCase())
        ? [...tags, pendingTag]
        : tags;

    setSubmitting(true);
    try {
      await onSave({
        id: existingNote?._id,
        journeyId: journeyId || existingNote?.journeyId?._id || existingNote?.journeyId,
        songId: song?._id || existingNote?.songId?._id || existingNote?.songId,
        note: note.trim(),
        memory: memory.trim(),
        tags: finalTags,
        memoryDate,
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
        <div className="fixed inset-0 z-[85] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative w-full max-w-lg glass-panel rounded-2xl border border-white/15 p-6"
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-400/30 flex items-center justify-center">
                  <NotebookPen className="w-5 h-5 text-lavender" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-white">
                    {existingNote ? 'Edit Music Memory' : 'Attach Personal Music Note'}
                  </h3>
                  {song && (
                    <p className="text-xs text-slate-400">
                      {song.title} — {song.artist}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-slate-400 hover:text-white"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="mb-4 px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 text-sm text-rose-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Personal Note *
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g., This song reminds me of my college memories."
                  className="input-dark text-sm resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Memory Story / Context
                </label>
                <textarea
                  rows={3}
                  value={memory}
                  onChange={(e) => setMemory(e.target.value)}
                  placeholder="Describe where you were, who you were with, or why this track matters..."
                  className="input-dark text-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Memory Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={memoryDate}
                      onChange={(e) => setMemoryDate(e.target.value)}
                      className="input-dark pl-9 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Add Custom Tags
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ',') {
                          e.preventDefault();
                          addTag();
                        }
                      }}
                      placeholder="College, Friends..."
                      className="input-dark text-sm flex-1"
                    />
                    <button type="button" onClick={addTag} className="btn-secondary px-3">
                      Add
                    </button>
                  </div>
                </div>
              </div>

              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/20 text-lavender border border-violet-400/30"
                    >
                      <Tag className="w-3 h-3" />
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="hover:text-white"
                        aria-label={`Remove tag ${tag}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button type="button" onClick={onClose} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="btn-primary">
                  <Save className="w-4 h-4" />
                  {submitting ? 'Saving...' : 'Save Memory'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
