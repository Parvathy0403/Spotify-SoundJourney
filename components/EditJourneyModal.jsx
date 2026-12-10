import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Save, X } from 'lucide-react';
import { COVER_PRESETS, JOURNEY_CATEGORIES } from '../utils/formatters';

export default function EditJourneyModal({ isOpen, journey, onClose, onSave }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Custom',
    mood: '',
    estimatedDuration: 45,
    coverImage: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (journey) {
      setForm({
        title: journey.title || '',
        description: journey.description || '',
        category: journey.category || 'Custom',
        mood: journey.mood || '',
        estimatedDuration: journey.estimatedDuration || 45,
        coverImage: journey.coverImage || COVER_PRESETS[0].url,
      });
      setError('');
    }
  }, [journey, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title.trim() || !form.description.trim()) {
      setError('Journey name and description are required.');
      return;
    }

    setSubmitting(true);
    try {
      await onSave(journey._id, {
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        estimatedDuration: Number(form.estimatedDuration) || 45,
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
            className="relative w-full max-w-lg glass-panel rounded-2xl border border-white/15 p-6 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-display font-bold text-white">Edit Journey Details</h3>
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
                  Journey Name *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  className="input-dark text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Description *
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="input-dark text-sm resize-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    className="input-dark text-sm"
                  >
                    {JOURNEY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#0E101B]">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Estimated Duration (mins)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={1440}
                    value={form.estimatedDuration}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, estimatedDuration: e.target.value }))
                    }
                    className="input-dark text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Mood (optional)
                </label>
                <input
                  type="text"
                  value={form.mood}
                  onChange={(e) => setForm((f) => ({ ...f, mood: e.target.value }))}
                  placeholder="e.g., Nostalgic & Cinematic"
                  className="input-dark text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Cover Image URL
                </label>
                <input
                  type="url"
                  value={form.coverImage}
                  onChange={(e) => setForm((f) => ({ ...f, coverImage: e.target.value }))}
                  className="input-dark text-sm"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button type="button" onClick={onClose} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="btn-primary">
                  <Save className="w-4 h-4" />
                  {submitting ? 'Updating...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
