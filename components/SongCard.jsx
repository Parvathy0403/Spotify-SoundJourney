import { Draggable } from '@hello-pangea/dnd';
import { Edit2, GripVertical, NotebookPen, Play, Trash2 } from 'lucide-react';
import { formatDuration } from '../utils/formatters';

export default function SongCard({
  song,
  index,
  onEditSong,
  onRemoveSong,
  onOpenNote,
  onPlaySong,
}) {
  const hasNotes = (song.notesCount || 0) > 0;

  return (
    <Draggable draggableId={String(song._id)} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`group flex items-center gap-3 p-3 rounded-xl border transition-all ${
            snapshot.isDragging
              ? 'bg-[#1D2240] border-violet-400 shadow-glow scale-[1.01]'
              : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 hover:border-violet-400/35'
          }`}
        >
          <div
            {...provided.dragHandleProps}
            className="text-slate-500 hover:text-lavender cursor-grab active:cursor-grabbing p-0.5 shrink-0"
            title="Drag to reorder or move across stages"
          >
            <GripVertical className="w-4 h-4" />
          </div>

          <div className="relative w-11 h-11 rounded-lg overflow-hidden shrink-0 border border-white/10">
            <img src={song.artwork} alt={song.title} className="w-full h-full object-cover" />
            {onPlaySong && (
              <button
                type="button"
                onClick={() => onPlaySong(song)}
                className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity"
                aria-label={`Play ${song.title}`}
              >
                <Play className="w-4 h-4 fill-white" />
              </button>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-white truncate">{song.title}</p>
              {hasNotes && (
                <button
                  type="button"
                  onClick={() => onOpenNote(song)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-violet-500/20 text-lavender border border-violet-400/30 shrink-0 hover:bg-violet-500/30"
                  title="View or add personal note"
                >
                  <NotebookPen className="w-2.5 h-2.5" />
                  {song.notesCount}
                </button>
              )}
            </div>
            <p className="text-xs text-slate-400 truncate">
              {song.artist}
              {song.album ? ` • ${song.album}` : ''}
            </p>
          </div>

          <span className="text-xs font-medium text-slate-400 tabular-nums shrink-0 mr-1">
            {formatDuration(song.duration)}
          </span>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onOpenNote(song)}
              className={`p-1.5 rounded-lg transition-colors ${
                hasNotes
                  ? 'text-lavender bg-violet-500/15 hover:bg-violet-500/25'
                  : 'text-slate-400 hover:text-lavender hover:bg-white/10'
              }`}
              title={hasNotes ? 'Manage personal notes' : 'Add personal note'}
              aria-label="Personal note"
            >
              <NotebookPen className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onEditSong(song)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-sky-300 hover:bg-white/10 transition-colors"
              title="Edit song"
              aria-label="Edit song"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onRemoveSong(song)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
              title="Remove song"
              aria-label="Remove song"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </Draggable>
  );
}
